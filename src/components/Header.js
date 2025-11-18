// src/components/Header.js
import React from 'react';
import '../styles/Header.css';

const Header = () => {

  const actions = [
    { icon: "fas fa-home", label: "Transactions compte à compte" },
    { icon: "fas fa-mobile-alt", label: "Mise à dispositions" },
    { icon: "fas fa-phone", label: "Mobile money" },
    { icon: "fas fa-file-invoice", label: "Achat en ligne" },
    { icon: "fas fa-university", label: "Comptes vers Inter Banques" },
    { icon: "fas fa-shopping-cart", label: "Buy Goods" },
  ];

  return (
    <header className="header">
      <h1>Bienvenue sur l'Application eFirst Afriland, Arnold</h1>
      <span className="transparent-text"> Actions rapides...</span>
      <div className="header-actions">
        {actions.map((action, index) => (
          <button key={index}>
            <i className={action.icon}></i> {action.label}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;