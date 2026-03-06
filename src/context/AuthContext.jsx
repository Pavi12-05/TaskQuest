import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    // Check for saved user on load
    useEffect(() => {
        const savedUser = localStorage.getItem('taskquest_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        // Mock API call
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = { email, name: email.split('@')[0], level: 1, xp: 0 };
                setUser(mockUser);
                localStorage.setItem('taskquest_user', JSON.stringify(mockUser));
                toast.success('Welcome back, Hero!');
                setLoading(false);
                resolve(true);
            }, 1000);
        });
    };

    const signup = async (email, password) => {
        setLoading(true);
        // Mock API call
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = { email, name: email.split('@')[0], level: 1, xp: 0 };
                setUser(mockUser);
                localStorage.setItem('taskquest_user', JSON.stringify(mockUser));
                toast.success('Adventure begins! Account created.');
                setLoading(false);
                resolve(true);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('taskquest_user');
        toast('See you next time!', { icon: '👋' });
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
