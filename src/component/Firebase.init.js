// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCmfDHHOm9BGKVLZkGOBNuT780CWbfTXs0",
  authDomain: "lms-website-4cf5d.firebaseapp.com",
  projectId: "lms-website-4cf5d",
  storageBucket: "lms-website-4cf5d.firebasestorage.app",
  messagingSenderId: "354378507189",
  appId: "1:354378507189:web:9bf70f5bf70e2763106ffc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);