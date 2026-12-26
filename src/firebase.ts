import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD39hGRqhplmHMZK_rNE78IKHRR4AyK4eM",
  authDomain: "finance-e3cf8.firebaseapp.com",
  projectId: "finance-e3cf8",
  storageBucket: "finance-e3cf8.firebasestorage.app",
  messagingSenderId: "905574727390",
  appId: "1:905574727390:web:6f1c08cfd583db97594c4f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
