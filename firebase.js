import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBYo1tgrnMp_mrWgYZUxoOdh3YpnN5ZAs4",
    authDomain: "techworld-82224.firebaseapp.com",
    projectId: "techworld-82224",
    storageBucket: "techworld-82224.firebasestorage.app",
    messagingSenderId: "1040596887191",
    appId: "1:1040596887191:web:aee4b4ebbbf204dbd6abd2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };