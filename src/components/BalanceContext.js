import React, { createContext, useContext, useState, useEffect } from 'react';

const BalanceContext = createContext();

export const BalanceProvider = ({ children }) => {
  const [showBalance, setShowBalance] = useState(() => {
    // Lire la valeur depuis localStorage au démarrage
    const stored = localStorage.getItem('showBalance');
    return stored !== null ? JSON.parse(stored) : true;
  });

  // Sauvegarder à chaque changement
  useEffect(() => {
    localStorage.setItem('showBalance', JSON.stringify(showBalance));
  }, [showBalance]);

  return (
    <BalanceContext.Provider value={{ showBalance, setShowBalance }}>
      {children}
    </BalanceContext.Provider>
  );
};

export const useBalance = () => useContext(BalanceContext);
