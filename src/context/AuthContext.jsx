import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");
        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const data = await authService.login(email, password);
            // Assuming headers or body contains token. 
            // Based on typical flows, if response returns token:
            const token = data.token || data.access_token;
            const userInfo = { email, ...data }; // Store minimal user info

            if (token) {
                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(userInfo));
                setUser(userInfo);
                return { success: true };
            }
            return { success: false, error: "No token received" };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || "Login failed. Please try again."
            };
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
