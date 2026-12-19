'use client';
// Quote form: saves the lead to Firebase (if configured) and opens WhatsApp with the details.
// "Use my current location" adds the customer's exact GPS location as a Google Maps link.
import { useState } from 'react';
import { SERVICES, SITE } from '@/lib/site';
import { saveLead, type Lead } from '@/lib/firebase';

const empty = {
  name: '', phone: '', area: '', service: SERVICES[0].t, dia: '6.5 inch',
  property: 'Independent house', space: 'Open space', depth: '', message: '',
};

type Loc = { lat: number; lng: number; accuracy: number };
type Status = 'idle' | 'loading' | 'done' | 'error';

const mapsLink = (l: Loc) => `https://maps.google.com/?q=${l.lat.toFixed(6)},${l.lng.toFixed(6)}`;

export default function QuoteForm() {
  const [f, setF] = useState(empty);
  const [loc, setLoc] = useState<Loc | null>(null);
  const [locStatus, setLocStatus] = useState<Status>('idle');
  const [locMsg, setLocMsg] = useState('');
  const [note, setNote] = useState<{ t: string; c?: string }>({ t: 'Opens WhatsApp – nothing is sent until you press send there.' });
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const getLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocStatus('error');
      setLocMsg('This phone/browser does not support location. Please type your area.');
      return;
    }
    setLocStatus('loading');
    setLocMsg('Getting your location… please allow when asked.');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const l = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy) };
        setLoc(l);
        setLocStatus('done');
        setLocMsg(`Location added (accurate to about ${l.accuracy} m).`);
      },
      (err) => {
        setLocStatus('error');
        setLocMsg(
          err.code === err.PERMISSION_DENIED
            ? 'Location permission is blocked. Allow location for this site in your browser settings, or type your area.'
            : 'Could not get your location. Turn on GPS/location and try again, or type your area.'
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
      setNote({ t: 'Please add your name, and your area or current location.', c: 'err' });
      return;
    }
    const lines = [
      'Hello Aurora Borewells, I need a quote.',
      `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.area && `Area: ${f.area}`,
      loc && `Location: ${mapsLink(loc)}`,
      `Service: ${f.service}`,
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
    setNote({ t: 'Thank you! Please press send in WhatsApp. We will call you back soon.', c: 'ok' });
    setF(empty);
    clearLocation();
  };

  return (
    <form id="qf" onSubmit={onSubmit} noValidate>
      <label>Your name<input id="qName" value={f.name} onChange={set('name')} autoComplete="name" placeholder="e.g. Ravi Kumar" maxLength={70} /></label>
      <label>Phone<input id="qPhone" value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile" maxLength={15} /></label>

      <div className="full locbox">
        <label>Area / locality<input id="qArea" value={f.area} onChange={set('area')} placeholder="e.g. Kukatpally" maxLength={100} /></label>
        {locStatus !== 'done' ? (
          <button type="button" className="locbtn" onClick={getLocation} disabled={locStatus === 'loading'}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor" /></svg>
            {locStatus === 'loading' ? 'Getting location…' : 'Use my current location'}
          </button>
        ) : (
          <div className="locok">
            <span>Exact location added</span>
            <a href={mapsLink(loc!)} target="_blank" rel="noopener">View on map</a>
            <button type="button" onClick={clearLocation}>Remove</button>
          </div>
        )}
        {locMsg && <p className={`hint ${locStatus === 'error' ? 'err' : locStatus === 'done' ? 'ok' : ''}`} aria-live="polite">{locMsg}</p>}
        <p className="hint">Best used when you are at the drilling site – we get the exact spot on Google Maps.</p>
      </div>

      <label>Service
        <select id="qSvc" value={f.service} onChange={set('service')}>
          {SERVICES.map((s) => <option key={s.t}>{s.t}</option>)}
          <option>Not sure – please advise</option>
        </select>
      </label>
      <label>Drilling Dia
        <select id="qDia" value={f.dia} onChange={set('dia')}>
          <option>4.5 inch</option><option>6.5 inch</option><option>Not sure – please advise</option>
        </select>
      </label>
      <label>Property type
        <select id="qProp" value={f.property} onChange={set('property')}>
          <option>Independent house</option><option>Apartment</option><option>Farm / open land</option><option>Commercial / factory</option>
        </select>
      </label>
      <label>Drilling space
        <select id="qSpace" value={f.space} onChange={set('space')}>
          <option>Open space</option><option>Under roof / inside building</option><option>Narrow lane / tight access</option><option>Not sure</option>
        </select>
      </label>
      <label className="full">Approx. depth (feet, optional)<input id="qDepth" value={f.depth} onChange={set('depth')} inputMode="numeric" placeholder="e.g. 600" maxLength={6} /></label>
      <label className="full">Message (optional)<textarea id="qMsg" value={f.message} onChange={set('message')} placeholder="Anything we should know about the site?" maxLength={900} /></label>
      <button type="submit" className="btn bw full">Send on WhatsApp</button>
      <p className={`hint full ${note.c ?? ''}`} aria-live="polite">{note.t}</p>
    </form>
  );
}
