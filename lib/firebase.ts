// lib/firebase.ts
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuration Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAYBMyO_H5RxXCHieMrxPEVxekMlFkerUw",
    authDomain: "portfolio-d07f3.firebaseapp.com",
    projectId: "portfolio-d07f3",
    storageBucket: "portfolio-d07f3.firebasestorage.app",
    messagingSenderId: "853673658093",
    appId: "1:853673658093:web:25e9ede2ac751d73496ee4"
};

// Initialiser Firebase (une seule fois)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Exporter Firestore (pas besoin de Storage, on utilise Cloudinary)
export const db = getFirestore(app);
export default app;