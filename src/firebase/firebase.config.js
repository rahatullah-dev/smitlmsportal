import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  setPersistence, 
  browserLocalPersistence 
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Singleton Firebase Application Initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Firebase Authentication Instance
export const auth = getAuth(app);

// Enable persistent local authentication sessions by default
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.warn('Firebase session persistence configuration error:', error);
});

// Firestore Database Instance
export const db = getFirestore(app);

export default app;
