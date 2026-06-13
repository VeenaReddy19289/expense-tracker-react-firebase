import { initializeApp } from "firebase/app";

import { getFirestore }
from "firebase/firestore";

import { getAuth }
from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC9DhyUtrbMM7cXLVo73Ou4b7KaNuCZ3ac",
  authDomain: "expense-tracker-b8633.firebaseapp.com",
  projectId: "expense-tracker-b8633",
  storageBucket: "expense-tracker-b8633.firebasestorage.app",
  messagingSenderId: "226055636494",
  appId: "1:226055636494:web:bbca5bd52d226d42f2de5f"
};



const app =
initializeApp(firebaseConfig);

export const db =
getFirestore(app);

export const auth =
getAuth(app);