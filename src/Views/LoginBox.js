// LoginBox.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../styles/LoginBox.css";

const LoginBox = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔁 Rediriger si déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/accueil");
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://192.168.120.115:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        login(data.token, data.role, data.expiresIn);
        navigate("/accueil");
      } else {
        setError(data.message || "Identifiants incorrects");
      }
    } catch (err) {
      console.error("Erreur :", err);
      setError("Erreur de connexion au serveur.");
    }
  };
/*
  {
    "success": true,
    "token": "abc123",
    "role": "admin",       // ou "user"
    "expiresIn": 3600      // en secondes
  }
*/  

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Bienvenue</h2>
        <p>Connectez-vous pour accéder à votre espace</p>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error-message">{error}</p>}
          <button type="submit">Connexion</button>
        </form>
      </div>
    </div>
  );
};

export default LoginBox;
