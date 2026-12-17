// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";
import {getAuth, initializeAuth, signInWithEmailAndPassword} from "firebase/auth";
import {Platform} from "react-native";

// @ts-expect-error
import {getReactNativePersistence} from 'firebase/auth'
import reactNativeAsyncStorage from "@react-native-async-storage/async-storage";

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
let auth : any
if(Platform.OS === 'web')
{
    auth = getAuth(app)
}else {
    auth = initializeAuth(app, {persistence : getReactNativePersistence(reactNativeAsyncStorage)})
}
const database = getFirestore(app)
const storage = getStorage(app)
export{app, database, storage, auth}