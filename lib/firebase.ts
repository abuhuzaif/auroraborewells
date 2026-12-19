// Firebase (client) â€“ saves quote requests ("leads") and customer reviews ("reviews") in Firestore.
// If env vars are missing, saving is skipped and WhatsApp still works.
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, addDoc, collection, serverTimestamp, query, where, limit, getDocs, type Timestamp } from 'firebase/firestore';

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseReady = Boolean(config.apiKey && config.projectId);

function db() {
  const app = getApps()[0] ?? initializeApp(config);
  return getFirestore(app);
}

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
  await addDoc(collection(db(), 'auroraLeads'), { ...lead, status: 'new', createdAt: serverTimestamp() });
  return true;
}

// ---------- Customer reviews ----------
// New reviews are saved with approved:true and show on the website straight away.
// To hide a bad review: Firebase Console > Firestore > reviews > set approved = false (or delete it).
export type ReviewInput = {
  name: string;
  area: string;
  service: number; // 1â€“5 stars
  charges: number; // 1â€“5 stars
  comment: string;
  lang: string;
};

export type Review = ReviewInput & { id: string; createdAt?: Timestamp | null };

export async function saveReview(r: ReviewInput): Promise<string> {
  if (!firebaseReady) throw new Error('not-configured');
  const ref = await addDoc(collection(db(), 'auroraReviews'), { ...r, approved: true, createdAt: serverTimestamp() });
  return ref.id;
}

export async function getApprovedReviews(max = 30): Promise<Review[]> {
  if (!firebaseReady) return [];
  const snap = await getDocs(query(collection(db(), 'auroraReviews'), where('approved', '==', true), limit(max)));
  const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Review, 'id'>) }));
  // newest first (sorted here, so no Firestore index is needed)
  return list.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
}
