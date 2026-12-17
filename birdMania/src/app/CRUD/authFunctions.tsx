import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "@/app/essentials/firebaseInit";
import {initializeAuth, signOut} from 'firebase/auth'


async function login(email : string, password: string)
{
    try {
        const userCred = await signInWithEmailAndPassword(auth, email, password)
        console.log("logged in" + userCred.user.uid)

    }catch (error){
        alert("somethin went probably a wrong password or email")
    }
}

async function signUp(email: string, password : string)
{
    try {
        await createUserWithEmailAndPassword(auth, email, password)
    }catch (error){
        alert("somethin went wrong")
    }
}

async function signOutOfApp()
{
    try {
        await signOut(auth)
    }catch (error)
    {
        alert("could not sign out")
    }
}

async function getCurrentAuth()
{
    return auth;
}



export {login, signUp, signOutOfApp, getCurrentAuth}