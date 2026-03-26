import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCIorfWVcAbQdd2ubDk9MTMZ7rCTk4afH4",
  authDomain: "sandra-portfolio-5b28a.firebaseapp.com",
  projectId: "sandra-portfolio-5b28a",
  storageBucket: "sandra-portfolio-5b28a.firebasestorage.app",
  messagingSenderId: "603558548942",
  appId: "1:603558548942:web:bd387c18c0d0287c00879f",
  measurementId: "G-QDJSJ1NFV4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, signInWithEmailAndPassword, onAuthStateChanged, signOut, collection, getDocs, addDoc, deleteDoc, doc };
