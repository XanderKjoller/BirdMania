import { onAuthStateChanged } from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "@/app/essentials/firebaseInit";

const Context = createContext<string | null>(null);

export const ContextProvider = ({ children }: any) => {
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        return onAuthStateChanged(auth, (user) => {
            setUserId(user?.uid ?? null);
        });
    }, []);

    return (
        <Context.Provider value={userId}>
            {children}
        </Context.Provider>
    );
};

export default Context;