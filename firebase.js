const { initializeApp } = require("firebase/app");
const { getDatabase } = require("firebase/database");

const firebaseConfig = {
  apiKey: "AIzaSyBaObaPnfyJNpxO6Sow4DGBtq0fTPXfos8",
  authDomain: "bharath-84cde.firebaseapp.com",
  databaseURL: "https://bharath-84cde-default-rtdb.firebaseio.com",
  projectId: "bharath-84cde",
  storageBucket: "bharath-84cde.firebasestorage.app",
  messagingSenderId: "690452218414",
  appId: "1:690452218414:web:d54887fbd8e9f18223d5bf"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

module.exports = db;