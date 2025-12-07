// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAFh6HuGMpQdXVMPRVy-7i7nnnQaWw_Mi8",
    authDomain: "bilal-store-50a56.firebaseapp.com",
    projectId: "bilal-store-50a56",
    storageBucket: "bilal-store-50a56.firebasestorage.app",
    messagingSenderId: "52755763593",
    appId: "1:52755763593:web:4daa234878f8a5dc809158"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;