// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// // 👇 Replace with your Firebase config from console

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Export services so you can use them in other files
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export const storage = getStorage(app);

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyB3E73MlEtZGPSehf77u0RT1mUp-Xv9Y9o",
  authDomain: "pgfinder-25e1f.firebaseapp.com",
  projectId: "pgfinder-25e1f",
  storageBucket: "pgfinder-25e1f.firebasestorage.app",
  messagingSenderId: "501728348269",
  appId: "1:501728348269:web:62f1b73105dc747f7c5764",
  measurementId: "G-N2TL3YJM99",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
