// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDz3Oy8eDF8OyaySN1gNaiIPXwls1io0ho",
  authDomain: "school-management-f12e8.firebaseapp.com",
  projectId: "school-management-f12e8",
  storageBucket: "school-management-f12e8.firebasestorage.app",
  messagingSenderId: "411781019293",
  appId: "1:411781019293:web:c82507b2d5f63d6ad80674",
  measurementId: "G-166L4P61H1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);