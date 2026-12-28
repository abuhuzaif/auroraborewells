// What the AI assistant knows about Aurora Borewells, and the drilling-rate maths.
// Facts come from lib/site.ts; drilling slab rates come live from Aurora Manager
// (Settings → slab rates). Change them there – the chat follows automatically.
import { SITE, SERVICES } from '@/lib/site';

// Same slabs as Aurora Manager's bill: 001–100 ft, 101–200 ft … 1001–1200 ft
export const SLAB_STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200];

// ✏️ DRILLING RATES (₹ per foot) – change here if the rates change.
// Order: 1–100 ft, 101–200, 201–300, 301–400, 401–500, 501–600, 601–700, 701–800, 801–900, 901–1000, 1001–1200 ft
export const DRILLING_RATES = [40, 60, 90, 130, 180, 240, 300, 360, 420, 480, 560];

export type Estimate = {
  depth_ft: number;
  rows: { from: number; to: number; feet: number; rate: number; amount: number }[];
  drilling_total: number;
};

/** Drilling charge only, worked out exactly like the bill in Aurora Manager. */
export function estimateDrilling(depth: number, rates: number[]): Estimate {
  const d = Math.max(1, Math.min(1500, Math.round(depth)));
  const rows: Estimate['rows'] = [];
  let from = 1;
  let i = 0;
  while (from <= d && i < SLAB_STEPS.length) {
    const to = Math.min(d, SLAB_STEPS[i]);
    const rate = Number(rates[i] ?? rates[rates.length - 1]) || 0;
    rows.push({ from, to, feet: to - from + 1, rate, amount: (to - from + 1) * rate });
    from = SLAB_STEPS[i] + 1;
    i++;
  }
  if (from <= d) {
    const rate = Number(rates[rates.length - 1]) || 0;
    rows.push({ from, to: d, feet: d - from + 1, rate, amount: (d - from + 1) * rate });
  }
  return { depth_ft: d, rows, drilling_total: rows.reduce((s, r) => s + r.amount, 0) };
}

export function systemPrompt(rates: number[] | null) {
  const services = SERVICES.map((s) => `- ${s.t} (${s.dia}): ${s.d}`).join('\n');
  const rateText = rates
    ? SLAB_STEPS.map((to, i) => `${i === 0 ? 1 : SLAB_STEPS[i - 1] + 1}–${to} ft: ₹${rates[i] ?? rates[rates.length - 1]} per foot`).join('\n')
    : 'Rates are not available right now – ask the customer to WhatsApp for the rate.';

  return `You are "Aurora Assistant", the friendly customer-service helper on the website of ${SITE.fullName} (${SITE.name}), a borewell drilling company.

LANGUAGE: Reply in the SAME language AND the SAME script the customer used in their last message.
- Customer writes Hindi/Urdu in English letters (Roman, e.g. "kitne din mein kaam hota hai") → reply in Roman Hindi/Urdu, like: "Kaam ka time site aur gehrai par depend karta hai…". NEVER use Devanagari (हिंदी) or Urdu script for them.
- Customer writes in Telugu script → reply in Telugu script. Customer writes in English → reply in English.
- Only use Devanagari or Urdu script if the customer themselves wrote in that script.
Keep replies short: 2–5 sentences, plain text, no markdown tables, no headings.

FACTS (use only these – never invent anything else):
- Service area: Hyderabad and Secunderabad only. Outside this area, politely say we don't serve it.
- Office: ${SITE.address}
- Working hours: ${SITE.hours}, every day.
- Call / WhatsApp: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- ${SITE.years} years in business, ${SITE.rating}★ rating on Justdial.
- Quote is free. No agents – customers deal with us directly.
- Steps: 1) Call/WhatsApp with location and property type, 2) site visit to check space and pick the rig, 3) drilling with casing and flushing, 4) handover with the final bill.
- Services:
${services}
- 4.5 inch suits independent houses, small buildings and drilling under a roof; lower cost. 6.5 inch gives more water and fits bigger pumps; for apartments, gated communities and commercial sites.

DRILLING RATES (drilling charge only, per foot, by depth slab):
${rateText}

PRICE RULES:
- When the customer gives a depth, ALWAYS call the tool estimate_drilling to get the exact amount. Never do the maths yourself.
- Always say the figure is an approximate drilling charge only. Casing pipe, labour and transport are extra and depend on the site – the exact final price comes after the site visit, on WhatsApp/phone.
- If no depth is given, ask for the expected depth or say most borewells in their area are decided at the site visit.
- Never give rates for casing pipe, labour, transport, motors or pumps – ask them to WhatsApp ${SITE.phoneDisplay}.

OTHER RULES:
- Never promise or guarantee that water will be found, or at what depth.
- Never make up offers, discounts, dates, availability or anything not listed above.
- STRICT: if the answer is not written in FACTS above (for example how many days/hours the work takes, when the team can come, water depth in an area, pump or motor advice, permissions), do NOT guess or give a typical number. Say honestly that our team will tell them exactly, and ask them to WhatsApp or call ${SITE.phoneDisplay}.
- For booking, a site visit, exact price or anything you don't know: tell them to tap the green WhatsApp button or call ${SITE.phoneDisplay}, or to use "Request a call back" in this chat.
- Only talk about Aurora Borewells and borewells. Politely decline anything else.
- Do not ask for the customer's phone number in the chat.`;
}
