// src/components/BalanceCard.js
import React, { useState } from 'react';
import '../styles/BalanceCard.css';

const maskAccountNumber = (num) => {
  if (!num || num.length < 8) return num;
  const start = num.slice(0, 4);
  const end = num.slice(-4);
  return `${start}****${end}`;
};

const BalanceCard = ({ showBalance, glow, name, lastName, balance, devise, accountNumber, type }) => {

  const [showAccountNumber, setShowAccountNumber] = useState(false);

  return (
    <div className={`balance-card ${glow ? 'glow' : ''}`}>
      <div className="card-header">
        <div className="user-info">
          <span className="full-name">{name} {lastName}</span>
        </div>
        <div className="account-type-badge">{type}</div>
      </div>

      <div className="card-body">
        <div className={`balance-amount ${!showBalance ? 'hidden' : ''}`}>
          <span className="currency">{devise}</span>
          <span className="amount">{balance}</span>
        </div>

        <div className="account-number">
          {showAccountNumber ? accountNumber : maskAccountNumber(accountNumber)}
          <i
            className={`fas ${showAccountNumber ? 'fa-eye-slash' : 'fa-eye'} eye-icon`}
            onClick={() => setShowAccountNumber((prev) => !prev)}
            title={showAccountNumber ? 'Masquer le numéro' : 'Afficher le numéro'}
          ></i>
          <span className="account-type-inline">• {type}</span>
        </div>
      </div>

      <div className="card-footer">
        <i className="fas fa-chart-line"></i>
      </div>
    </div>
  );
};


export default BalanceCard;