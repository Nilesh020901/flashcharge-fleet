import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAZpac4zaANYedgbok745s_jr1aAjS5CK8",
    authDomain: "flashcharge-fleet.firebaseapp.com",
    projectId: "flashcharge-fleet",
    storageBucket: "flashcharge-fleet.firebasestorage.app",
    messagingSenderId: "213684765966",
    appId: "1:213684765966:web:1095746dc9bd620f0a435f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);