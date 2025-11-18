import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Nav } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext"
import "../styles/Sidebar.css";

const Sidebar = ({ onLinkClick }) => {

  const { logout } = useAuth();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen); // Alterne entre ouvert et fermé
  };

  const handleLogout = () => {
    alert("Vous êtes déconnecté !");
    // Ajoutez ici votre logique de déconnexion
    logout();          // On réinitialise le contexte
    //navigate("/login"); // On redirige vers la page de connexion
  };

  return (
    <div className="sidebar">
      <div className="sidebar-nav">
        <div className="sidebar-logo">
          <img
            src={require("../assets/logo_efirst.png")}
            alt="Afriland eFirst Logo"
            className="logo"
          />
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">AK</div>
          <div className="user-info">
            <span>ARNOLD KALUNDA...</span>
            <span>24387087497</span>
          </div>
        </div>
        <hr></hr>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Nav className="flex-column">
            <ul>
              <li>
                <NavLink to="/" className="nav-link" onClick={onLinkClick} end>
                  <span className="nav-icon"><i className="fas fa-home" /></span>
                  <span className="nav-text">Home</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/accounts" className="nav-link" onClick={onLinkClick}>
                  <span className="nav-icon"><i className="fas fa-database" /></span>
                  <span className="nav-text">Mes comptes</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/transfert" className="nav-link" onClick={onLinkClick}>
                  <span className="nav-icon"><i className="fas fa-exchange-alt" /></span>
                  <span className="nav-text">Transactions</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/services" className="nav-link" onClick={onLinkClick}>
                  <span className="nav-icon"><i className="fas fa-hand-holding-dollar" /></span>
                  <span className="nav-text">Services</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/parametres" className="nav-link" onClick={onLinkClick}>
                  <span className="nav-icon"><i className="fas fa-cog" /></span>
                  <span className="nav-text">Paramétrages</span>
                </NavLink>
              </li>

              {/* Dropdown custom */}

            </ul>
          </Nav>
        </motion.div>
      </div>
    </div>

  );
};

export default Sidebar;
