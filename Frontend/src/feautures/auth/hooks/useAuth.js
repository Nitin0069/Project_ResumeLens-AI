
import { useContext, useEffect } from "react";
import { AuthContext } from "../services/auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);

        try {
            const data = await login({ email, password });
            setUser(data.user);
            return data;
        } catch (err) {
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);

        try {
            const data = await register({ username, email, password });
            setUser(data.user);
            return data;
        } catch (err) {
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);

        try {
            await logout();
            setUser(null);
        } catch (err) {
            throw err;
        } finally {
            setLoading(false);
        }
    };


useEffect(() => {
    const getAndSetUser = async () => {
        try {
            const response = await getMe();
            setUser(response.user);
        } catch (error) {
            if (error.response?.status === 401) {
                setUser(null);
            } else {
                           console.error("Failed to fetch user:", error);
            }
        } finally {
            setLoading(false);
        }
    };

    getAndSetUser();
}, [setUser, setLoading]);     

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout
    };
};
