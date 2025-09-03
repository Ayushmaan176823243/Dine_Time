// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfvSvlqsg-fRqZ_Wos-jpGTsevWQ0gU6A",
  authDomain: "dine-time-60f74.firebaseapp.com",
  projectId: "dine-time-60f74",
  storageBucket: "dine-time-60f74.firebasestorage.app",
  messagingSenderId: "443344140640",
  appId: "1:443344140640:web:5d97782b1e0dc6c40e8605",
  measurementId: "G-RTFRLB0V66",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
