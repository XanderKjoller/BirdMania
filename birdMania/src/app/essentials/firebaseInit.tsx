// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
    apiKey: "AIzaSyBT9aDijbAxV5pbh2iZwt50kf6h934NzCk",
    authDomain: "mandatorydb-41108.firebaseapp.com",
    projectId: "mandatorydb-41108",
    storageBucket: "mandatorydb-41108.firebasestorage.app",
    messagingSenderId: "451125046122",
    appId: "1:451125046122:web:529cb09e3dc00d084d5313",
    measurementId: "G-V8N9JE928N"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getFirestore(app)
const storage = getStorage(app)
export{app, database, storage}