import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = (userId, password) => {
    if (userId === "admin" && password === "1234") {
        const authUser = { userId, name: "Admin" };
        setUser(authUser);
        localStorage.setItem("user", JSON.stringify(authUser));
        return true;
    }
    return false;
};
const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
};

if (!user && typeof window !== "undefined") {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
        try {
        setUser(JSON.parse(savedUser));
        } catch (e) {
        localStorage.removeItem("user");
    }
    }
}

return (
    <AuthContext.Provider value={{ user, login, logout }}>
    {children}
    </AuthContext.Provider>
);
}

export function useAuth() {
    return useContext(AuthContext);
}
