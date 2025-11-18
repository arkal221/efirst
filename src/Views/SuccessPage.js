import React from 'react';

const SuccessPage = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light text-success text-center">
      <h1 className="mb-3">🎉 Transfert réussi !</h1>
      <p>Votre transaction a été validée avec succès.</p>
      <p className="text-muted">Redirection automatique vers l’accueil...</p>
    </div>
  );
};

export default SuccessPage;
