import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA5gNqCYZu3344hocqsvD_vjW2jx0L_-y4",
  authDomain: "interview-ai-1d982.firebaseapp.com",
  projectId: "interview-ai-1d982",
  storageBucket: "interview-ai-1d982.firebasestorage.app",
  messagingSenderId: "763523287518",
  appId: "1:763523287518:web:a8d253a6606271b08754f",
  measurementId: "G-KGTWNGTGYM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);