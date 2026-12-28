// AI customer service for auroraborewells.in
// POST { messages: [{ role: 'user' | 'model', text }] }  →  { reply, wa }
// Uses the free Google Gemini key in GEMINI_API_KEY (Vercel env / .env.local).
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

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json(fallback(lang));

  const msgs = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
    .slice(-12)
    .map((m) => ({ role: m.role, parts: [{ text: scrub(m.text.slice(0, 600)) }] }));
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return NextResponse.json({ error: 'no question' }, { status: 400 });

  const rates = await getRates();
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
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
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
