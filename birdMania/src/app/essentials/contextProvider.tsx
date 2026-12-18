import { onAuthStateChanged } from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "@/app/essentials/firebaseInit";
import {useAdmin} from "@/app/CRUD/collections";
import {ContextValue} from "@/app/CRUD/referenceObjects";

const Context = createContext<ContextValue>({adminStatus: false, userId: null});

export const ContextProvider = ({children}: any) => {
    const [userId, setUserId] = useState<string | null>(null)
    const admins = useAdmin()
    const adminStatus = userId !== null && admins.some((a: any) => a.userId === userId)

    useEffect(() => {
        return onAuthStateChanged(auth, (user) => {
            console.log(userId, admins)
            setUserId(user?.uid ?? null)
        })
    }, [])

    return (
        <Context.Provider value={{adminStatus, userId}}>
            {children}
        </Context.Provider>
    )
}

export default Context;