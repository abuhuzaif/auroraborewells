'use client';
// Customer reviews: list of approved reviews + "Write a review" form with
// two star ratings (Service and Charges). New reviews show on the page straight away.
import { useEffect, useState } from 'react';
import { getApprovedReviews, saveReview, firebaseReady, type Review } from '@/lib/firebase';
import { DICT, type Lang } from '@/lib/i18n';

function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l3 6.6 7 .7-5.3 4.7 1.6 7L12 17.3 5.7 21l1.6-7L2 9.3l7-.7z" fill={n <= Math.round(value) ? '#f5b301' : '#d5deea'} />
        </svg>
      ))}
    </span>
  );
}

function StarInput({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (v: number) => void }) {
  return (
    <fieldset className="starin">
      <legend>{label}</legend>
      <div className="starin-row">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={n <= value ? 'on' : ''}>
            <input type="radio" name={id} value={n} checked={value === n} onChange={() => onChange(n)} />
            <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .7-5.3 4.7 1.6 7L12 17.3 5.7 21l1.6-7L2 9.3l7-.7z" /></svg>
            <span className="sr">{n}</span>
          </label>
        ))}
        <span className="starin-v">{value ? `${value}/5` : ''}</span>
      </div>
    </fieldset>
  );
}

const avg = (list: Review[], k: 'service' | 'charges') =>
  list.length ? list.reduce((s, r) => s + (Number(r[k]) || 0), 0) / list.length : 0;

export default function Reviews({ lang }: { lang: Lang }) {
  const T = DICT[lang].reviews;
  const [list, setList] = useState<Review[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [service, setService] = useState(0);
  const [charges, setCharges] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ t: string; c?: string } | null>(null);
  const [trap, setTrap] = useState(''); // hidden field: only spam bots fill it

  useEffect(() => {
    getApprovedReviews().then(setList).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !service || !charges) {
      setNote({ t: T.err, c: 'err' });
      return;
    }
    if (trap) return; // bot
    try {
      const last = Number(localStorage.getItem('aurora-review-at') || 0);
      if (Date.now() - last < 24 * 60 * 60 * 1000) {
        setNote({ t: T.already, c: 'err' });
        return;
      }
    } catch {}
    setBusy(true);
    try {
      const r = { name: name.trim(), area: area.trim(), service, charges, comment: comment.trim(), lang };
      const id = await saveReview(r);
      setList((l) => [{ ...r, id, createdAt: null }, ...l]); // show it right away
      try { localStorage.setItem('aurora-review-at', String(Date.now())); } catch {}
      setNote({ t: T.thanks, c: 'ok' });
      setOpen(false);
      setName(''); setArea(''); setService(0); setCharges(0); setComment('');
    } catch {
      setNote({ t: firebaseReady ? T.failed : T.notReady, c: 'err' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="band reviews" id="reviews">
      <div className="wrap">
        <h2 className="ul">{T.h}</h2>
        <p className="lead">{T.lead}</p>

        {list.length > 0 && (
          <div className="rv-sum">
            <div><b>{avg(list, 'service').toFixed(1)}</b><Stars value={avg(list, 'service')} size={22} /><span>{T.service}</span></div>
            <div><b>{avg(list, 'charges').toFixed(1)}</b><Stars value={avg(list, 'charges')} size={22} /><span>{T.charges}</span></div>
            <div><b>{list.length}</b><span>{T.count}</span></div>
          </div>
        )}

        {list.length > 0 ? (
          <div className="rv-list">
            {list.map((r) => (
              <article className="rv" key={r.id}>
                <div className="rv-top">
                  <span className="rv-av" aria-hidden="true">{(r.name || '?').trim().charAt(0).toUpperCase()}</span>
                  <div><b>{r.name}</b>{r.area && <span>{r.area}</span>}</div>
                </div>
                <div className="rv-rt"><span>{T.service}</span><Stars value={r.service} /></div>
                <div className="rv-rt"><span>{T.charges}</span><Stars value={r.charges} /></div>
                {r.comment && <p>{r.comment}</p>}
                {r.createdAt?.toDate && <small>{r.createdAt.toDate().toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</small>}
              </article>
            ))}
          </div>
        ) : (
          loaded && <p className="rv-empty">{T.empty}</p>
        )}

        {!open && note?.c === 'ok' && <p className="hint ok rv-done" aria-live="polite">{note.t}</p>}
        {!open ? (
          <button type="button" className="btn bn rv-open" onClick={() => { setOpen(true); setNote(null); }}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .7-5.3 4.7 1.6 7L12 17.3 5.7 21l1.6-7L2 9.3l7-.7z" fill="#f5b301" /></svg>
            {T.write}
          </button>
        ) : (
          <form className="rv-form" onSubmit={submit} noValidate>
            <h3 className="full">{T.formH}</h3>
            <label>{T.name}<input id="rvName" value={name} onChange={(e) => setName(e.target.value)} maxLength={50} autoComplete="name" /></label>
            <label>{T.area}<input id="rvArea" value={area} onChange={(e) => setArea(e.target.value)} maxLength={60} placeholder={T.areaPh} /></label>
            <div className="full rv-stars">
              <StarInput id="rvService" label={T.rateService} value={service} onChange={setService} />
              <StarInput id="rvCharges" label={T.rateCharges} value={charges} onChange={setCharges} />
            </div>
            <label className="full">{T.comment}<textarea id="rvComment" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} placeholder={T.commentPh} /></label>
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name="website" />
            <button type="submit" className="btn bn full" disabled={busy}>{busy ? T.sending : T.submit}</button>
            {note && <p className={`hint full ${note.c ?? ''}`} aria-live="polite">{note.t}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
