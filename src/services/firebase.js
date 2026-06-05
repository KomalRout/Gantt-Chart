// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAHorSYlBWQ8j-v7h_PVDEquhaCjuJT034",
  authDomain: "todo-app---gantt-chart.firebaseapp.com",
  projectId: "todo-app---gantt-chart",
  storageBucket: "todo-app---gantt-chart.firebasestorage.app",
  messagingSenderId: "666900253052",
  appId: "1:666900253052:web:2f2aff97587115b6a8fcf9",
  measurementId: "G-NPD5YBH64Y",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize with Firebase Auth provider
const provider = new GoogleAuthProvider();

provider.setCustomParameters({
  prompt: "select_account",
});

export const auth = getAuth();
export const db = getFirestore(app);
export const signInWithGoogle = () => signInWithPopup(auth, provider);
