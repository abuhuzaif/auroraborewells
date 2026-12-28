'use client';
// "Ask Aurora" – AI customer-service chat (bottom-right, above the WhatsApp button).
// Answers come from /api/chat (free Gemini key). WhatsApp is always one tap away.
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE, waLink } from '@/lib/site';
import { saveLead } from '@/lib/firebase';
import { estimateDrilling, DRILLING_RATES } from '@/lib/chatKnowledge';
import './AiChat.css';

type Msg = { role: 'user' | 'model'; text: string; wa?: boolean };

// Ready answers for the quick buttons – no AI used, so they never use up the free AI limit.
const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
const r300 = estimateDrilling(300, DRILLING_RATES).drilling_total;
const FAQ = {
  en: [
    { q: 'What services do you offer?', a: `We offer:\n• New borewell drilling (4.5" & 6.5") with casing and flushing\n• Robo drilling 6.5" for narrow lanes and compounds\n• 4.5" drilling under a roof / inside a building\n• 6.5" drilling for apartments and commercial sites\n• Old borewell rebore\nService area: Hyderabad & Secunderabad, ${SITE.hoursShort} every day.`, wa: false },
    { q: 'Drilling rate for 300 ft?', a: `For 300 ft the drilling charge is about ${inr(r300)} (drilling only).\nCasing pipe, labour and transport are extra and depend on your site. The exact price is given after a free site visit – WhatsApp or call us.`, wa: true },
    { q: 'Can you drill under a roof?', a: 'Yes. Our low-height rig drills 4.5" borewells under a roof slab or inside a building, without breaking the structure. Ideal for independent houses and small buildings.', wa: false },
    { q: 'Do you rebore old borewells?', a: 'Yes. If your borewell has gone dry or gives less water, we can rebore it deeper (4.5" & 6.5"). Send us the old borewell details on WhatsApp and we will tell you if a rebore will work.', wa: true },
    { q: 'Which areas do you cover?', a: `We work only in Hyderabad and Secunderabad, every day ${SITE.hours}. Tell us your area/colony on WhatsApp for a free quote.`, wa: true },
  ],
  te: [
    { q: 'మీ సర్వీసెస్ ఏమిటి?', a: `మా సర్వీసెస్:\n• కొత్త బోర్‌వెల్ డ్రిల్లింగ్ (4.5" & 6.5") – కేసింగ్, ఫ్లషింగ్‌తో\n• ఇరుకైన గల్లీల కోసం 6.5" రోబో డ్రిల్లింగ్\n• పైకప్పు కింద / బిల్డింగ్ లోపల 4.5" డ్రిల్లింగ్\n• అపార్ట్‌మెంట్లు, కమర్షియల్ సైట్ల కోసం 6.5" డ్రిల్లింగ్\n• పాత బోర్‌వెల్ రీబోర్\nహైదరాబాద్ & సికింద్రాబాద్, ప్రతిరోజు ${SITE.hoursShort}.`, wa: false },
    { q: '300 అడుగులకు డ్రిల్లింగ్ రేటు?', a: `300 అడుగులకు డ్రిల్లింగ్ ఛార్జ్ సుమారు ${inr(r300)} (డ్రిల్లింగ్ మాత్రమే).\nకేసింగ్ పైప్, లేబర్, ట్రాన్స్‌పోర్ట్ అదనం – సైట్‌ను బట్టి మారుతుంది. ఫ్రీ సైట్ విజిట్ తర్వాత ఖచ్చితమైన ధర చెబుతాం – WhatsApp లేదా కాల్ చేయండి.`, wa: true },
    { q: 'పైకప్పు కింద డ్రిల్లింగ్ చేస్తారా?', a: 'అవును. మా తక్కువ ఎత్తు రిగ్‌తో పైకప్పు కింద లేదా బిల్డింగ్ లోపల 4.5" బోర్‌వెల్ వేస్తాం – నిర్మాణానికి నష్టం లేకుండా. ఇండిపెండెంట్ ఇళ్లకు సరైనది.', wa: false },
    { q: 'పాత బోర్‌వెల్ రీబోర్ చేస్తారా?', a: 'అవును. మీ బోర్‌వెల్ ఎండిపోయినా లేదా నీళ్లు తగ్గినా, లోతుగా రీబోర్ చేస్తాం (4.5" & 6.5"). పాత బోర్ వివరాలు WhatsApp‌లో పంపండి – రీబోర్ పనిచేస్తుందో చెబుతాం.', wa: true },
    { q: 'ఏ ఏరియాల్లో సర్వీస్ ఉంది?', a: `మేము హైదరాబాద్ మరియు సికింద్రాబాద్‌లో మాత్రమే పని చేస్తాం, ప్రతిరోజు ${SITE.hours}. ఫ్రీ కోట్ కోసం మీ ఏరియా WhatsApp‌లో చెప్పండి.`, wa: true },
  ],
};

const T = {
  en: {
    btn: 'Ask Aurora',
    title: 'Aurora Assistant',
    sub: 'AI help • replies in seconds',
    hello: `Hi! 👋 I'm the Aurora Borewells assistant. Ask me about our services, drilling rates, area or timings. You can write in English, Telugu or Hindi.`,
    ph: 'Type your question…',
    send: 'Send',
    wa: 'WhatsApp us',
    call: 'Request a call back',
    name: 'Your name', phone: 'Mobile number', area: 'Area / colony',
    submit: 'Request call back', cancel: 'Cancel',
    thanks: 'Thank you! Our team will call you soon. 🙏',
    bad: 'Please enter your name, a 10-digit mobile number and your area.',
    ai: 'AI answers can make mistakes. Confirm the final price on WhatsApp/call.',
    typing: 'typing…',
  },
  te: {
    btn: 'అరోరాను అడగండి',
    title: 'అరోరా అసిస్టెంట్',
    sub: 'AI సహాయం • వెంటనే సమాధానం',
    hello: 'నమస్తే! 👋 నేను అరోరా బోర్‌వెల్స్ అసిస్టెంట్‌ని. మా సర్వీసెస్, డ్రిల్లింగ్ రేట్లు, ఏరియా లేదా టైమింగ్స్ గురించి అడగండి. తెలుగు, ఇంగ్లీష్ లేదా హిందీలో రాయవచ్చు.',
    ph: 'మీ ప్రశ్న రాయండి…',
    send: 'పంపు',
    wa: 'WhatsApp చేయండి',
    call: 'కాల్ బ్యాక్ కావాలి',
    name: 'మీ పేరు', phone: 'మొబైల్ నంబర్', area: 'ఏరియా / కాలనీ',
    submit: 'కాల్ బ్యాక్ అడగండి', cancel: 'రద్దు',
    thanks: 'ధన్యవాదాలు! మా టీమ్ త్వరలో మీకు కాల్ చేస్తుంది. 🙏',
    bad: 'దయచేసి పేరు, 10 అంకెల మొబైల్ నంబర్ మరియు ఏరియా ఇవ్వండి.',
    ai: 'AI సమాధానాల్లో తప్పులు ఉండవచ్చు. ఫైనల్ ధర WhatsApp/కాల్‌లో నిర్ధారించుకోండి.',
    typing: 'టైప్ చేస్తోంది…',
  },
};

export default function AiChat() {
  const lang = usePathname()?.startsWith('/te') ? 'te' : 'en';
  const L = T[lang];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(false);
  const [lead, setLead] = useState({ name: '', phone: '', area: '' });
  const [err, setErr] = useState('');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, busy, form, open]);

  const ask = async (q: string) => {
    q = q.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', text: q }];
    setMsgs(next);
    setText('');
    setBusy(true);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, messages: next.map(({ role, text }) => ({ role, text })) }),
      });
      const j = await r.json();
      setMsgs([...next, { role: 'model', text: j.reply || L.bad, wa: !!j.wa }]);
    } catch {
      setMsgs([...next, { role: 'model', text: `${SITE.phoneDisplay}`, wa: true }]);
    } finally {
      setBusy(false);
    }
    window.gtag?.('event', 'ai_chat_question');
  };

  const sendLead = async () => {
    const phone = lead.phone.replace(/\D/g, '').slice(-10);
    if (!lead.name.trim() || phone.length !== 10 || !lead.area.trim()) return setErr(L.bad);
    setErr('');
    saveLead({
      name: lead.name.trim().slice(0, 70), phone, area: lead.area.trim().slice(0, 110),
      service: 'AI chat call back', dia: '', property: '', space: '', depth: '',
      message: msgs.filter((m) => m.role === 'user').map((m) => m.text).join(' | ').slice(0, 900),
      source: 'ai-chat',
    }).catch(() => {});
    window.gtag?.('event', 'ai_chat_callback');
    setForm(false);
    setLead({ name: '', phone: '', area: '' });
    setMsgs((m) => [...m, { role: 'model', text: L.thanks }]);
  };

  // quick button → instant ready answer (no AI)
  const quick = (f: { q: string; a: string; wa: boolean }) => {
    setMsgs((m) => [...m, { role: 'user', text: f.q }, { role: 'model', text: f.a, wa: f.wa }]);
    window.gtag?.('event', 'ai_chat_quick');
  };

  const lastQ = [...msgs].reverse().find((m) => m.role === 'user')?.text;

  return (
    <>
      {!open && (
        <button className="aic-fab" onClick={() => setOpen(true)} aria-label={L.btn}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z"/></svg>
          <span>{L.btn}</span>
        </button>
      )}
      {open && (
        <div className="aic" role="dialog" aria-label={L.title}>
          <div className="aic-hd">
            <img src="/icons/icon-192.png" alt="" width={40} height={40} />
            <div><b>{L.title}</b><small>{L.sub}</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
          <div className="aic-body" ref={box}>
            <div className="aic-m bot">{L.hello}</div>
            {msgs.length === 0 && (
              <div className="aic-chips">{FAQ[lang].map((f) => <button key={f.q} onClick={() => quick(f)}>{f.q}</button>)}</div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`aic-m ${m.role === 'user' ? 'me' : 'bot'}`}>
                {m.text}
                {m.wa && (
                  <a className="aic-wa" href={waLink(lastQ ? `Hello Aurora Borewells, ${lastQ}` : undefined)} target="_blank" rel="noopener">💬 {L.wa}</a>
                )}
              </div>
            ))}
            {busy && <div className="aic-m bot aic-typing">{L.typing}</div>}
            {form && (
              <div className="aic-form">
                <input placeholder={L.name} value={lead.name} maxLength={70} onChange={(e) => setLead({ ...lead, name: e.target.value })} autoComplete="name" />
                <input placeholder={L.phone} value={lead.phone} inputMode="numeric" maxLength={14} onChange={(e) => setLead({ ...lead, phone: e.target.value })} autoComplete="tel" />
                <input placeholder={L.area} value={lead.area} maxLength={110} onChange={(e) => setLead({ ...lead, area: e.target.value })} />
                {err && <p className="aic-err">{err}</p>}
                <div><button className="aic-ok" onClick={sendLead}>{L.submit}</button><button onClick={() => setForm(false)}>{L.cancel}</button></div>
              </div>
            )}
          </div>
          <div className="aic-acts">
            <a href={waLink(lastQ ? `Hello Aurora Borewells, ${lastQ}` : undefined)} target="_blank" rel="noopener" className="wa">💬 {L.wa}</a>
            {!form && <button onClick={() => setForm(true)}>📞 {L.call}</button>}
          </div>
          <form className="aic-in" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={L.ph} maxLength={500} aria-label={L.ph} />
            <button disabled={busy || !text.trim()} aria-label={L.send}>➤</button>
          </form>
          <p className="aic-note">{L.ai}</p>
        </div>
      )}
    </>
  );
}
