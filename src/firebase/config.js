// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDXE99MNO92xfPi5l1bhbnYChcKqSvcxdc",
  authDomain: "react-2026-9059d.firebaseapp.com",
  projectId: "react-2026-9059d",
  storageBucket: "react-2026-9059d.firebasestorage.app",
  messagingSenderId: "531467953363",
  appId: "1:531467953363:web:888bda0a8cac7b099ea026",
  measurementId: "G-BL5ZK3Z4ZR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getAuth(app);

//para el login
export { db, auth };
