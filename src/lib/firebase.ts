import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyC2r2znwaApxZG7I2DC2c_vPsqSg_3ZkJc",
    authDomain: "chez-moi-89c02.firebaseapp.com",
    projectId: "chez-moi-89c02",
    storageBucket: "chez-moi-89c02.firebasestorage.app",
    messagingSenderId: "991616694286",
    appId: "1:991616694286:web:f329c3af4f3e0050eda45f",
    measurementId: "G-3TBK81W46X"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
