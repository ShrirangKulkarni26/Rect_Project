import {useState} from "react";
import {AuthContext} from "./AuthContext.js";

export function AuthProvider({children}) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <AuthContext.Provider value={{isLoggedIn, setIsLoggedIn}}>
            {children}
        </AuthContext.Provider>
    );
}
