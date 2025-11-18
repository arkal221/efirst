// /src/contexts/AuthContext.js
import React, { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [logoutTimer, setLogoutTimer] = useState(null);

  // Lecture depuis le localStorage au démarrage
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    if (savedToken) {
      setToken(savedToken);
      setUserRole(savedRole);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (token, role, expiresInSeconds = 300) => {
    setToken(token);
    setUserRole(role);
    setIsAuthenticated(true);

    // Stockage local
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);

    // Déconnexion automatique
    const timer = setTimeout(() => {
      logout();
    }, expiresInSeconds * 1000); // Par défaut 1h

    setLogoutTimer(timer);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setToken(null);
    setUserRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    if (logoutTimer) {
      clearTimeout(logoutTimer);
      setLogoutTimer(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, token, userRole, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
