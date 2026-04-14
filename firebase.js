import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB5XOdGTloFSs9ecfVhEQmjgyhbt3lgqCw",
  authDomain: "aula0604-944a5.firebaseapp.com",
  projectId: "aula0604-944a5",
  storageBucket: "aula0604-944a5.firebasestorage.app",
  messagingSenderId: "849868480060",
  appId: "1:849868480060:web:9b54014f337b10141ced39",
  measurementId: "G-SFJJX3Y6C6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };