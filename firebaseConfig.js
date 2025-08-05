// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from 'firebase/firestore'
const firebaseConfig = {
  apiKey: "AIzaSyDDEhMd0Wjs5zTfAGtS6CXvfikp2EEWFio",
  authDomain: "com.senacdf.telaLogin",
  projectId: "senac-app-login-pedro",
  storageBucket: "senac-app-login-pedro.firebasestorage.app",
  messagingSenderId: "875732034198",
  appId: "1:875732034198:android:8b6d81272cfbf2d22b98b7",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { auth, db };
