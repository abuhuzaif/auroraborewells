'use client';
// Quote form: saves the lead to Firebase (if configured) and opens WhatsApp with the details.
// "Use my current location" adds the customer's exact GPS location as a Google Maps link.
import { useState } from 'react';
import { SERVICES, SITE } from '@/lib/site';
import { saveLead, type Lead } from '@/lib/firebase';
import { DICT, type Lang } from '@/lib/i18n';

const empty = {
  name: '', phone: '', area: '', service: SERVICES[0].t, dia: '6.5 inch',
  property: 'Independent house', space: 'Open space', depth: '', message: '',
};

type Loc = { lat: number; lng: number; accuracy: number };
type Status = 'idle' | 'loading' | 'done' | 'error';

const mapsLink = (l: Loc) => `https://maps.google.com/?q=${l.lat.toFixed(6)},${l.lng.toFixed(6)}`;

export default function QuoteForm({ lang }: { lang: Lang }) {
  const L = DICT[lang].form;
  const [f, setF] = useState(empty);
  const [loc, setLoc] = useState<Loc | null>(null);
  const [locStatus, setLocStatus] = useState<Status>('idle');
  const [locMsg, setLocMsg] = useState('');
  const [note, setNote] = useState<{ t: string; c?: string }>({ t: L.hint });
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const getLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocStatus('error');
      setLocMsg(L.locUnsupported);
      return;
    }
    setLocStatus('loading');
    setLocMsg(L.locGetting);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const l = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy) };
        setLoc(l);
        setLocStatus('done');
        setLocMsg(L.locAdded(l.accuracy));
      },
      (err) => {
        setLocStatus('error');
        setLocMsg(
          err.code === err.PERMISSION_DENIED ? L.locDenied : L.locFailed
        );
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };

  const clearLocation = () => {
    setLoc(null);
    setLocStatus('idle');
    setLocMsg('');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || (!f.area.trim() && !loc)) {
      setNote({ t: L.err, c: 'err' });
      return;
    }
    const lines = [
      'Hello Aurora Borewells, I need a quote.',
      `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.area && `Area: ${f.area}`,
      loc && `Location: ${mapsLink(loc)}`,
      `Service: ${f.service}`,
      lang === 'te' && 'Language: Telugu',
      `Drilling Dia: ${f.dia}`,
      f.depth && `Depth: ${f.depth} ft`,
      `Property: ${f.property}`,
      `Space: ${f.space}`,
      f.message && `Note: ${f.message}`,
    ].filter(Boolean);
    // Open WhatsApp first (must happen inside the click, or phones block it)
    window.open(`https://wa.me/${SITE.phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
    const source = new URLSearchParams(window.location.search).get('source') || 'website';
    const lead: Lead = {
      ...f, name: f.name.trim(), area: f.area.trim(), source,
      ...(loc ? { lat: loc.lat, lng: loc.lng, accuracy: loc.accuracy, mapLink: mapsLink(loc) } : {}),
    };
    saveLead(lead).catch(() => {});
    setNote({ t: L.thanks, c: 'ok' });
    setF(empty);
    clearLocation();
  };

  return (
    <form id="qf" onSubmit={onSubmit} noValidate>
      <p className="svc-area full" role="note">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor" /></svg>
        {L.areaNote}
      </p>
      <label>{L.name}<input id="qName" value={f.name} onChange={set('name')} autoComplete="name" maxLength={70} /></label>
      <label>{L.phone}<input id="qPhone" value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" maxLength={15} /></label>

      <div className="full locbox">
        <label>{L.area}<input id="qArea" value={f.area} onChange={set('area')} maxLength={100} /></label>
        {locStatus !== 'done' ? (
          <button type="button" className="locbtn" onClick={getLocation} disabled={locStatus === 'loading'}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor" /></svg>
            {locStatus === 'loading' ? L.locLoading : L.locBtn}
          </button>
        ) : (
          <div className="locok">
            <span>{L.locOk}</span>
            <a href={mapsLink(loc!)} target="_blank" rel="noopener">{L.locView}</a>
            <button type="button" onClick={clearLocation}>{L.locRemove}</button>
          </div>
        )}
        {locMsg && <p className={`hint ${locStatus === 'error' ? 'err' : locStatus === 'done' ? 'ok' : ''}`} aria-live="polite">{locMsg}</p>}
        <p className="hint">{L.locTip}</p>
      </div>

      <label>{L.service}
        <select id="qSvc" value={f.service} onChange={set('service')}>
          {SERVICES.map((s, i) => <option key={s.t} value={s.t}>{DICT[lang].services[i].t}</option>)}
          <option value="Not sure">{L.notSure}</option>
        </select>
      </label>
      <label>{L.dia}
        <select id="qDia" value={f.dia} onChange={set('dia')}>
          {L.diaOpts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label>{L.property}
        <select id="qProp" value={f.property} onChange={set('property')}>
          {L.propOpts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label>{L.space}
        <select id="qSpace" value={f.space} onChange={set('space')}>
          {L.spaceOpts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label className="full">{L.depth}<input id="qDepth" value={f.depth} onChange={set('depth')} inputMode="numeric" placeholder={L.depthPh} maxLength={6} /></label>
      <label className="full">{L.message}<textarea id="qMsg" value={f.message} onChange={set('message')} placeholder={L.messagePh} maxLength={900} /></label>
      <button type="submit" className="btn bw full">{L.submit}</button>
      <p className={`hint full ${note.c ?? ''}`} aria-live="polite">{note.t}</p>
    </form>
  );
}
