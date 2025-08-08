// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import 'bootstrap/dist/css/bootstrap.min.css';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAWztkCCDd7Kd3hj-OhkD7qaQKGXrp35E",
  authDomain: "fir-crud-react-ba040.firebaseapp.com",
  projectId: "fir-crud-react-ba040",
  storageBucket: "fir-crud-react-ba040.firebasestorage.app",
  messagingSenderId: "976953560842",
  appId: "1:976953560842:web:b4ef51e9df1b9d797b34f3",
  measurementId: "G-M3R0LCQZXK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };
export default app;