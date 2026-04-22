// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzk8FAg9M31DQdHEDfr2sRGeKEWEeo3Hc",
  authDomain: "netflixgpt-15af2.firebaseapp.com",
  projectId: "netflixgpt-15af2",
  storageBucket: "netflixgpt-15af2.appspot.com",
  messagingSenderId: "88031305738",
  appId: "1:88031305738:web:40e70ff2b01b6427263ff3",
  measurementId: "G-WVVFFGY884"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();