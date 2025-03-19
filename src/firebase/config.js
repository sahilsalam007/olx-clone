// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore'
import { getStorage } from "firebase/storage";





// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBjsAtTlmL3Mh__nT387MfySRWu66ClW2A",
  authDomain: "olx-clone-9a396.firebaseapp.com",
  projectId: "olx-clone-9a396",
  storageBucket:  "olx-clone-9a396.appspot.com",
  messagingSenderId: "226947700525",
  appId: "1:226947700525:web:1b79d6b7076ce45ba125a4"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
const auth = getAuth(firebase)
const db = getFirestore(firebase)
const storage = getStorage(firebase)
export { auth, db, storage ,firebase}
