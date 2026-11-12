// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDDXj3-6RyZM3FRLpNXqU4jby1LsYvOBmQ",
  authDomain: "netflix-gpt-9d230.firebaseapp.com",
  projectId: "netflix-gpt-9d230",
  storageBucket: "netflix-gpt-9d230.firebasestorage.app",
  messagingSenderId: "412062591333",
  appId: "1:412062591333:web:5743aa51ba6690133c998c",
  measurementId: "G-GCQPXZ0FT4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth();