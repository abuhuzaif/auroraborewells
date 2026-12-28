// AI customer service for auroraborewells.in
// POST { messages: [{ role: 'user' | 'model', text }] }  →  { reply, wa }
// AI provider: GROQ_API_KEY (free Groq, preferred) – or GEMINI_API_KEY (Google Gemini) as a fallback.
// Drilling rates: from lib/chatKnowledge.ts (DRILLING_RATES). Optional: if AURORA_SUPABASE_URL/ANON_KEY are set,
// they are read live from Aurora Manager instead (Supabase RPC public_drilling_rates).
// If anything fails (no key, free limit reached, network), the customer is sent to WhatsApp.
import { NextResponse } from 'next/server';
import { systemPrompt, estimateDrilling, DRILLING_RATES } from '@/lib/chatKnowledge';
import { SITE } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Msg = { role: 'user' | 'model'; text: string };

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';
const GEMINI_URL = `${process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com'}/v1beta/models/${MODEL}:generateContent`;

// ---- drilling rates from Aurora Manager, cached for 10 minutes ----
let rateCache: { at: number; rates: number[] | null } = { at: 0, rates: null };
async function getRates(): Promise<number[] | null> {
  if (Date.now() - rateCache.at < 10 * 60_000) return rateCache.rates;
  const url = process.env.AURORA_SUPABASE_URL;
  const key = process.env.AURORA_SUPABASE_ANON_KEY;
  let rates: number[] | null = null;
  if (url && key) {
    try {
      const r = await fetch(`${url}/rest/v1/rpc/public_drilling_rates`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: '{}',
        cache: 'no-store',
      });
      if (r.ok) {
        const j = await r.json();
        if (Array.isArray(j) && j.length) rates = j.map(Number).filter((n) => Number.isFinite(n));
      }
    } catch {}
  }
  // No Aurora Manager link (or it failed)? Use the rates written in lib/chatKnowledge.ts
  rateCache = { at: Date.now(), rates: rates && rates.length ? rates : rateCache.rates || DRILLING_RATES };
  return rateCache.rates;
}

// ---- simple per-visitor limit: 20 messages per 10 minutes ----
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}

// Phone numbers / emails never go to the AI (Gemini free tier may use prompts to improve Google's products)
const scrub = (s: string) =>
  s.replace(/\+?\d[\d\s-]{8,}\d/g, '[number]').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]');

const fallback = (lang: string) => ({
  reply:
    lang === 'te'
      ? `క్షమించండి, ప్రస్తుతం నేను సమాధానం ఇవ్వలేకపోతున్నాను. దయచేసి WhatsApp లేదా కాల్ చేయండి: ${SITE.phoneDisplay}`
      : `Sorry, I can't answer right now. Please WhatsApp or call us: ${SITE.phoneDisplay}`,
  wa: true,
});

export async function POST(req: Request) {
  let body: { messages?: Msg[]; lang?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }
  const lang = body.lang === 'te' ? 'te' : 'en';
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();
  if (limited(ip)) return NextResponse.json(fallback(lang));

  const groqKey = process.env.GROQ_API_KEY;
  const key = process.env.GEMINI_API_KEY;
  if (!groqKey && !key) return NextResponse.json(fallback(lang));

  const msgs = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
    .slice(-8)
    .map((m) => ({ role: m.role, parts: [{ text: scrub(m.text.slice(0, 600)) }] }));
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return NextResponse.json({ error: 'no question' }, { status: 400 });

  const rates = await getRates();
  if (groqKey) return NextResponse.json(await askGroq(groqKey, msgs, rates, lang));
  const contents: unknown[] = [...msgs];
  const payload = () => ({
    systemInstruction: { parts: [{ text: systemPrompt(rates) }] },
    contents,
    tools: rates
      ? [{ functionDeclarations: [{
          name: 'estimate_drilling',
          description: 'Exact approximate drilling charge (drilling only, no casing/labour/transport) for a borewell depth in feet, using Aurora\'s slab rates.',
          parameters: { type: 'OBJECT', properties: { depth_ft: { type: 'NUMBER', description: 'Borewell depth in feet' } }, required: ['depth_ft'] },
        }] }]
      : undefined,
    generationConfig: { temperature: 0.3, maxOutputTokens: 600 },
  });

  try {
    for (let round = 0; round < 3; round++) {
      const r = await fetch(GEMINI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key || '' },
        body: JSON.stringify(payload()),
        signal: AbortSignal.timeout(20_000),
      });
      if (!r.ok) {
        console.error('gemini', r.status, (await r.text()).slice(0, 300));
        return NextResponse.json(fallback(lang));
      }
      const j = await r.json();
      const content = j?.candidates?.[0]?.content;
      const parts: { text?: string; functionCall?: { name: string; args?: { depth_ft?: number } } }[] = content?.parts || [];
      const call = parts.find((p) => p.functionCall)?.functionCall;
      if (call && call.name === 'estimate_drilling' && rates) {
        const est = estimateDrilling(Number(call.args?.depth_ft) || 0, rates);
        contents.push(content); // keep the model turn as-is (includes thought signatures)
        contents.push({ role: 'user', parts: [{ functionResponse: { name: 'estimate_drilling', response: { ...est, note: 'drilling only; casing pipe, labour, transport extra; final price after site visit' } } }] });
        continue;
      }
      const text = parts.map((p) => p.text || '').join('').trim();
      if (!text) return NextResponse.json(fallback(lang));
      const wa = /whatsapp|వాట్సాప్|call|కాల్|site visit|visit|book/i.test(text);
      return NextResponse.json({ reply: text, wa });
    }
    return NextResponse.json(fallback(lang));
  } catch (e) {
    console.error('chat error', e);
    return NextResponse.json(fallback(lang));
  }
}

// ---------- Groq (OpenAI-compatible, free tier) ----------
// Each Groq model has its OWN free limit – if one is used up (429) or missing, the next one is tried.
// Override with GROQ_MODELS="model-a,model-b" in Vercel if Groq renames models.
const GROQ_MODELS = (process.env.GROQ_MODELS || 'openai/gpt-oss-120b,openai/gpt-oss-20b,llama-3.3-70b-versatile,qwen/qwen3-32b')
  .split(',').map((m) => m.trim()).filter(Boolean);
type GMsg = { role: 'user' | 'model'; parts: { text: string }[] };
async function askGroq(key: string, msgs: GMsg[], rates: number[] | null, lang: string) {
  const messages: Record<string, unknown>[] = [
    { role: 'system', content: systemPrompt(rates) },
    ...msgs.map((m) => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.parts[0].text })),
  ];
  const tools = rates
    ? [{ type: 'function', function: {
        name: 'estimate_drilling',
        description: "Exact approximate drilling charge (drilling only, no casing/labour/transport) for a borewell depth in feet, using Aurora's slab rates.",
        parameters: { type: 'object', properties: { depth_ft: { type: 'number', description: 'Borewell depth in feet' } }, required: ['depth_ft'] },
      } }]
    : undefined;
  let mi = 0; // which model we are on
  try {
    for (let round = 0; round < 3 + GROQ_MODELS.length; round++) {
      const model = GROQ_MODELS[mi];
      if (!model) break;
      const r = await fetch(`${process.env.GROQ_API_BASE || 'https://api.groq.com'}/openai/v1/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, messages, tools, temperature: 0.3, max_tokens: 700 }),
        signal: AbortSignal.timeout(25_000),
      });
      if (!r.ok) {
        console.error('groq', model, r.status, (await r.text()).slice(0, 300));
        // limit reached / model gone / busy → try the next free model
        if ([429, 404, 400, 413, 498, 500, 502, 503].includes(r.status) && mi < GROQ_MODELS.length - 1) { mi++; continue; }
        return fallback(lang);
      }
      const j = await r.json();
      const msg = j?.choices?.[0]?.message;
      const calls: { id: string; function: { name: string; arguments: string } }[] = msg?.tool_calls || [];
      if (calls.length && rates) {
        messages.push({ role: 'assistant', content: msg.content || '', tool_calls: calls });
        for (const c of calls) {
          let depth = 0;
          try { depth = Number(JSON.parse(c.function.arguments || '{}').depth_ft) || 0; } catch {}
          const est = estimateDrilling(depth, rates);
          messages.push({ role: 'tool', tool_call_id: c.id, content: JSON.stringify({ ...est, note: 'drilling only; casing pipe, labour, transport extra; final price after site visit' }) });
        }
        continue;
      }
      const text = String(msg?.content || '').trim();
      if (!text) return fallback(lang);
      return { reply: text, wa: /whatsapp|వాట్సాప్|call|కాల్|site visit|visit|book/i.test(text) };
    }
  } catch (e) {
    console.error('groq error', e);
  }
  return fallback(lang);
}
