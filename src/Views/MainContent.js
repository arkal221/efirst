import React, { useState } from 'react';
import BalanceCard from '../components/BalanceCard';
import AnimatedPage from '../components/AnimatedPage';
import '../styles/MainContent.css';
import { useBalance } from '../components/BalanceContext';

const accounts = [
  { name: 'Arnold Kalunda', lastName: 'Mulamba', balance: 101.39, devise: 'USD', accountNumber: '711001865350', type: 'Savings' },
  { name: 'Arnold Kalunda', lastName: 'Mulamba', balance: 250.75, devise: 'CDF', accountNumber: '711001865351', type: 'Checking' },
];

const MainContent = () => {
  //const { isSidebarOpen } = useOutletContext();
  const { showBalance, setShowBalance } = useBalance(); // utiliser contexte
  const [animateEye, setAnimateEye] = useState(false);

  const toggleAllBalances = () => {
    setShowBalance(prev => !prev);
  };

  const toggleBalance = () => {
    setShowBalance((prev) => !prev);
    setAnimateEye(true);
    setTimeout(() => setAnimateEye(false), 300); // durée de l'animation
  };

  return (
    <AnimatedPage>
      <main className={`content`}>
        <div className="header-with-toggle">
          <h2>My balance</h2>
          {/**<i
          className={`fa ${showBalance ? 'fa-eye-slash' : 'fa-eye'} eye-toggle-global`}
          onClick={toggleAllBalances}
          title={showBalance ? 'Masquer tous les soldes' : 'Afficher tous les soldes'}
        ></i> */}
          <button className="balance-toggle-bar" onClick={toggleBalance}>
            <i className={`fas ${showBalance ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            <span className="toggle-label">
              {showBalance ? 'Masquer solde' : 'Afficher solde'}
            </span>
          </button>


        </div>

        <div className="balance-cards">
          {accounts.map((account, index) => (
            <BalanceCard
              key={index}
              showBalance={showBalance}
              glow={animateEye} // ici tu réutilises le même déclencheur
              name={account.name}
              lastName={account.lastName}
              balance={account.balance}
              devise={account.devise}
              accountNumber={account.accountNumber}
              type={account.type}
            />

          ))}
        </div>

        <div className="forex-calculator">
          <a href="#/">Forex calculator <i className="fas fa-arrow-right"></i></a>
        </div>
      </main>
    </AnimatedPage>

  );
};

export default MainContent;
