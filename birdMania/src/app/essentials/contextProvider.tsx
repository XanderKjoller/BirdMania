import { onAuthStateChanged } from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "@/app/essentials/firebaseInit";
import {useAdmin} from "@/app/CRUD/collections";
import {ContextValue} from "@/app/CRUD/referenceObjects";

const Context = createContext<ContextValue>({adminStatus: false, userId: null, userEmail:null});

export const ContextProvider = ({children}: any) => {
    const [userId, setUserId] = useState<string | null>(null)
    const [userEmail, setUserEmail] = useState<string | null>(null)
    const admins = useAdmin()
    const adminStatus = userId !== null && admins.some((a: any) => a.userId === userId)

    useEffect(() => {
        return onAuthStateChanged(auth, (user) => {
            setUserId(user?.uid ?? null)
            setUserEmail(user?.email ?? null)
        })
    }, [])

    return (
        <Context.Provider value={{adminStatus, userId, userEmail}}>
            {children}
        </Context.Provider>
    )
}

export default Context;