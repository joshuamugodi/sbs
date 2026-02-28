import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const isPlaceholderConfig =
  !firebaseConfig.apiKey ||
  firebaseConfig.apiKey.includes('YOUR_') ||
  !firebaseConfig.projectId ||
  firebaseConfig.projectId.includes('YOUR_');

let app;
export const auth = isPlaceholderConfig ? null : getAuth((app = initializeApp(firebaseConfig)));
export const db = isPlaceholderConfig ? null : getFirestore(app);
export const storage = isPlaceholderConfig ? null : getStorage(app);