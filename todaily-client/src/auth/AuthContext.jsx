import { createContext, useContext, useState } from "react"

const AuthContext = createContext(null)

// owns token state
export function AuthProvider({ children }) {
    // read token
    const [token, setToken] = useState(() => localStorage.getItem("token"))

    // login function
    const login = (newToken) => {
        // set new jwt token
        setToken(newToken)
        localStorage.setItem("token", newToken)
    }

    // logout function
    const logout = () => {
        // remove jwt token
        setToken(null)
        localStorage.removeItem("token")
    }

    return (
        <AuthContext.Provider
            value={{ token, isAuthenticated: Boolean(token), login, logout}}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
    return ctx;
}