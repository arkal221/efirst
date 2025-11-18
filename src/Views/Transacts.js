import React, { useState } from 'react';
import RecapTransferModal from '../components/RecapTransferModal';
const App = () => {
  const [showRecap, setShowRecap] = useState(false);

  const transferData = {
    fromAccount: '1234567890',
    fromAccountName: 'Compte Courant',
    beneficiaryName: 'Marie Dupont',
    beneficiaryAccount: '9876543210',
    amount: '1500',
    reason: 'Paiement facture',
    remainingBalance: '3500' // <-- nouvelle donnée ajoutée ici
  };


  const handleConfirm = () => {
    setShowRecap(false);
    alert('Virement validé ✅');
  };

  const handleEdit = () => {
    setShowRecap(false);
    alert('Retour à l\'édition 📝');
  };

  return (
    <div className="container">
      <h2>Inline form</h2>
      <p>Make the viewport larger than 768px wide to see that all of the form elements are inline, left aligned, and the labels are alongside.</p>
      <form class="form-inline" action="/action_page.php">
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" class="form-control" id="email" placeholder="Enter email" name="email"/>
        </div>
        <div class="form-group">
          <label for="pwd">Password:</label>
          <input type="password" class="form-control" id="pwd" placeholder="Enter password" name="pwd"/>
        </div>
        <div class="checkbox">
          <label><input type="checkbox" name="remember"/> Remember me</label>
        </div>
        <button type="submit" class="btn btn-default">Submit</button>
      </form>
    </div>
  );
};

export default App;
