// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBma9CAwJ78Gwxa0TGSFriCMcopY_ShIUQ",
    authDomain: "portfolio-ee50b.firebaseapp.com",
    projectId: "portfolio-ee50b",
    storageBucket: "portfolio-ee50b.firebasestorage.app",
    messagingSenderId: "331735435821",
    appId: "1:331735435821:web:0b688e231f65892336c6a4",
    measurementId: "G-MZRKDGJGP3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const firestore = getFirestore(app);
export { analytics, auth, firestore }
