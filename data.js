// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBaObaPnfyJNpxO6Sow4DGBtq0fTPXfos8",
  authDomain: "bharath-84cde.firebaseapp.com",
  projectId: "bharath-84cde",
  storageBucket: "bharath-84cde.firebasestorage.app",
  messagingSenderId: "690452218414",
  appId: "1:690452218414:web:d54887fbd8e9f18223d5bf",
  measurementId: "G-3YZWWC94JS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);