import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage on app start
    const savedLoginState = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(savedLoginState === "true");
    setLoading(false);
  }, []);

  const login = (phoneNumber) => {
    if (phoneNumber === "+917184510132") {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      return { success: true };
    }
    return { success: false, error: "Invalid phone number" };
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  const value = {
    isLoggedIn,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;