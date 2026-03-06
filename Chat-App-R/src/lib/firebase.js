import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "reactchatapp-43683.firebaseapp.com",
  projectId: "reactchatapp-43683",
  storageBucket: "reactchatapp-43683.firebasestorage.app",
  messagingSenderId: "309679210909",
  appId: "1:309679210909:web:d614a3406eec16edfc2f74",
  measurementId: "G-ZPCXT521B9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
