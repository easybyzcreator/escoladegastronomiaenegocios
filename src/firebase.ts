import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQifPw3JlGxsM3IySZb48G9R-d_3lqrIk",
  authDomain: "app-dn-beauty-studio.firebaseapp.com",
  projectId: "app-dn-beauty-studio",
  storageBucket: "app-dn-beauty-studio.firebasestorage.app",
  messagingSenderId: "805584912529",
  appId: "1:805584912529:web:ed86777a63350ea9a2bf30",
  measurementId: "G-4VFLN7B6BJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
