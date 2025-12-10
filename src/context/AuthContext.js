import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Mock Login
    const login = async (email, password) => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setUser({ id: '1', email, name: 'Test User' });
            setIsLoading(false);
        }, 1000);
    };

    // Mock Signup
    const signup = async (email, password, name) => {
        setIsLoading(true);
        setTimeout(() => {
            setUser({ id: '1', email, name });
            setIsLoading(false);
        }, 1000);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
