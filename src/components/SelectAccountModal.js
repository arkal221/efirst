import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const SelectAccountModal = ({ showModal, setShowModal, accounts, selectedAccount, setSelectedAccount }) => {
  const [showBalances, setShowBalances] = useState(true);

  const handleSelectAccount = (accountNumber) => {
    setSelectedAccount(accountNumber);
    setShowModal(false);
  };

  return (
    <AnimatePresence>
      {showModal && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.3 }}
        >
          <Modal show onHide={() => setShowModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Sélectionner un compte</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div style={{ textAlign: 'right', marginBottom: 10 }}>
                <button
                  onClick={() => setShowBalances(!showBalances)}
                  style={{
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    color: '#007bff',
                    fontSize: 14
                  }}
                >
                  {showBalances ? '🙈 Masquer soldes' : '👁️ Afficher soldes'}
                </button>
              </div>

              {accounts.map((acc) => {
                const isSelected = selectedAccount === acc.accountNumber;
                return (
                  <div
                    key={acc.accountNumber}
                    onClick={() => handleSelectAccount(acc.accountNumber)}
                    style={{
                      cursor: 'pointer',
                      padding: 12,
                      marginBottom: 8,
                      borderRadius: 10,
                      backgroundColor: isSelected ? '#e0f7fa' : '#f9f9f9',
                      border: isSelected ? '2px solid #26a69a' : '1px solid #ccc',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ marginRight: 10, fontSize: 24 }}>🏦</div>
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{acc.accountName}</div>
                        <div style={{ fontWeight: 'bold' }}>{acc.accountType}</div>
                        <div style={{ fontSize: 12 }}>{acc.accountNumber}</div>
                        <div style={{ fontSize: 13 }}>
                          Solde : {showBalances ? `${acc.balance} ${acc.accountDevise}` : '••••'}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div style={{ fontSize: 20, color: 'green' }}>✅</div>
                    )}
                  </div>
                );
              })}
            </Modal.Body>
          </Modal>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SelectAccountModal;
