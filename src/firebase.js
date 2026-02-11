import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgzd9OuU5sqjS04CVLRu71NgCApcCHvRE",
  authDomain: "life-wealth-dashboard.firebaseapp.com",
  projectId: "life-wealth-dashboard",
  storageBucket: "life-wealth-dashboard.firebasestorage.app",
  messagingSenderId: "291510501320",
  appId: "1:291510501320:web:7f9765ff302cef64608afd",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
