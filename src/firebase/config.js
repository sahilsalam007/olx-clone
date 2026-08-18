// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore'
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPGE9QW4DHrcjnETENvV6U8ns5ysz0_Jg",
  authDomain: "olx-clone-17cd9.firebaseapp.com",
  projectId: "olx-clone-17cd9",
  storageBucket: "olx-clone-17cd9.firebasestorage.app",
  messagingSenderId: "447102683088",
  appId: "1:447102683088:web:61a111f761db15f4b15bd5"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
const auth = getAuth(firebase)
const db = getFirestore(firebase)
const storage = getStorage(firebase)
export { auth, db, storage ,firebase}
