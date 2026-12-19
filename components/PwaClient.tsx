'use client';
// Registers the service worker and shows an install bar at the bottom of the screen
// as soon as the page opens (Android: one-tap Install, iPhone: "Add to Home Screen" steps).
import { useEffect, useState } from 'react';
import { DICT, type Lang } from '@/lib/i18n';

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const KEY = 'aurora-install-dismissed';
const WEEK = 7 * 24 * 60 * 60 * 1000;

function dismissedRecently() {
  try {
    const t = Number(localStorage.getItem(KEY) || 0);
    return Date.now() - t < WEEK;
  } catch {
    return false;
  }
}

export default function PwaClient({ lang }: { lang: Lang }) {
  const T = DICT[lang].install;
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone || dismissedRecently()) return;

    // Show the install bar only on phones/tablets, never on laptop/PC
    const uaMobile = /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent);
    const touchMac = navigator.userAgent.includes('Mac') && 'ontouchend' in document; // iPad
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (!((uaMobile || touchMac) && coarse)) return;

    // iPhone / iPad Safari: no install prompt exists, so show the steps instead
    const ua = navigator.userAgent;
    const isIos = /iphone|ipad|ipod/i.test(ua) || (ua.includes('Mac') && 'ontouchend' in document);
    if (isIos) {
      setIos(true);
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
      setShow(true);
    };
    const onInstalled = () => setShow(false);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-install-bar', show);
  }, [show]);

  const close = () => {
    setShow(false);
    try { localStorage.setItem(KEY, String(Date.now())); } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    setDeferred(null);
    if (choice.outcome === 'accepted') setShow(false);
    else close();
  };

  if (!show) return null;
  return (
    <div className="ibar" role="dialog" aria-label={T.title}>
      <img src="/icons/icon-192.png" alt="" width={44} height={44} />
      <div className="ibar-t">
        <b>{T.title}</b>
        {ios ? (
          <span>
            {T.iosA} <svg width="16" height="16" viewBox="0 0 24 24" aria-label="Share" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" /></svg> {T.iosB} <b>{T.iosC}</b>
          </span>
        ) : (
          <span>{T.android}</span>
        )}
      </div>
      {!ios && <button className="ibar-go" onClick={install}>{T.btn}</button>}
      <button className="ibar-x" onClick={close} aria-label={T.close}>✕</button>
    </div>
  );
}
