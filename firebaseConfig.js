/*// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "@react-native-firebase/firestore";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPjCPldP_kacn06CkI9m0F8rz0IEi-9Q4",
  authDomain: "formdetails-e3211.firebaseapp.com",
  projectId: "formdetails-e3211",
  storageBucket: "formdetails-e3211.firebasestorage.app",
  messagingSenderId: "345723384339",
  appId: "1:345723384339:web:44b27faf8f5e6c2f0f05e6",
  measurementId: "G-M3MTV91XJN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app) ;*/


// firebaseConfig.js

import firestore from '@react-native-firebase/firestore';

// Export Firestore instance for use in other files
export const db = firestore();