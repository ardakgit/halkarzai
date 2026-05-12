import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC25jl-zxaaqsEXgQFrzJsJGGOWRqwlobE",
    authDomain: "halkarzai-8943d.firebaseapp.com",
    projectId: "halkarzai-8943d",
    storageBucket: "halkarzai-8943d.firebasestorage.app",
    messagingSenderId: "1040352720576",
    appId: "1:1040352720576:web:b6986dc39ad581c86bdf25",
    measurementId: "G-HZ4C28GVMN"
};

// Initialize Firebase (Next.js is server-side rendered, so we make sure to not initialize multiple times)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// Initialize Analytics safely (only runs in browser, avoids Next.js hydration errors)
let analytics: any = null;
if (typeof window !== "undefined") {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, db, storage, auth, analytics };
