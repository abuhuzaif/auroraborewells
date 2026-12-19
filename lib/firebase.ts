// Firebase (client) – saves quote requests to Firestore "leads".
// If env vars are missing, saving is skipped and WhatsApp still works.
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, addDoc, collection, serverTimestamp } from 'firebase/firestore';

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseReady = Boolean(config.apiKey && config.projectId);

export type Lead = {
  name: string;
  phone: string;
  area: string;
  service: string;
  dia: string;
  property: string;
  space: string;
  depth: string;
  message: string;
  source: string;
  // exact GPS location (only when the customer taps "Use my current location")
  lat?: number;
  lng?: number;
  accuracy?: number;
  mapLink?: string;
};

export async function saveLead(lead: Lead) {
  if (!firebaseReady) return false;
  const app = getApps()[0] ?? initializeApp(config);
  const db = getFirestore(app);
  await addDoc(collection(db, 'leads'), { ...lead, status: 'new', createdAt: serverTimestamp() });
  return true;
}
