import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import '../styles/TransactionForm.css';

/////
import SelectAccountModal from '../components/SelectAccountModal';
import RecapTransferModal from '../components/RecapTransferModal';
import StepIndicator from '../components/StepIndicator';

const TransactionForm = () => {
    // États pour les différents modals et champs du formulaire
    const [showAccountModal, setShowAccountModal] = useState(false);
    const [showBeneficiaryModal, setShowBeneficiaryModal] = useState(false);
    const [showSummaryModal, setShowSummaryModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    //const [currentStep, setCurrentStep] = useState(0);

    //
    const [error, setError] = useState('');
    //
    const [selectedAccount, setSelectedAccount] = useState('');
    const [beneficiaryNumber, setBeneficiaryNumber] = useState('');
    const [amount, setAmount] = useState('');
    const [reason, setreason] = useState('');
    const [remainingBalance, setRemainingBalance] = useState(null);

    // Exemple de liste de comptes
    const accounts = [
        { accountType: 'Compte Courant', accountName: 'Arnold KALUNDA', accountDevise: 'USD',accountNumber: '1234567890', balance: 2500 },
        { accountType: 'Compte Epargne', accountName: 'Arnold KALUNDA', accountDevise: 'USD',accountNumber: '0987654321', balance: 10500 },
        { accountType: 'Compte Dépôt spécial', accountName: 'Arnold KALUNDA', accountDevise: 'CDF',accountNumber: '4567890123', balance: 32000 },
        { accountType: 'Compte Courant', accountName: 'Aristote AKANI', accountDevise: 'CDF',accountNumber: '1223455', balance: 2500 },
        { accountType: 'Compte Epargne', accountName: 'Dominiique MUANZA', accountDevise: 'USD',accountNumber: '099877766', balance: 10500 },
        { accountType: 'Compte Dépôt spécial', accountName: 'Vivien TSHIBAKA KALUNDA', accountDevise: 'EUR',accountNumber: '33455666', balance: 32000 },
    
    ];
    // Lors de la validation du formulaire, on calcule le solde restant
    const handleConfirmTransaction = () => {
        if (!selectedAccount || !beneficiaryNumber || !amount || !reason) {
            alert('Veuillez remplir tous les champs.');
            return;
        }
        const account = accounts.find(acc => acc.accountNumber === selectedAccount);
        if (account && amount) {
            //setCurrentStep(1); 
            const newBalance = account.balance - parseFloat(amount);
            if (newBalance < 0) {
                alert('Solde insuffisant pour cette transaction.');
                return;
            }
            setRemainingBalance(newBalance);
        }
        setShowSummaryModal(true);

    };

    const handleCancelTransaction = () => {
        // Réinitialiser le formulaire ou simplement fermer l'écran
        setSelectedAccount('');
        setBeneficiaryNumber('');
        setAmount('');
        alert('Transaction annulée.');
    };

    // Confirmer la transaction (pensez ici à l'intégration backend)
    const handleValidateTransaction = () => {

        setLoading(true);
        setTimeout(() => {
            navigate('/otp', { state: { transferData } })
            setShowSummaryModal(false);
            // Réinitialiser le formulaire, si besoin.
            setSelectedAccount('');
            setBeneficiaryNumber('');
            setAmount('');
            setRemainingBalance(null);;
        }, 3000); // délai de 3 secondes pour simuler chargement

    };

    const transferData = {
        fromAccount: selectedAccount,
        fromAccountName: accounts.find(acc => acc.accountNumber === selectedAccount)?.accountName || '',
        currency : accounts.find(acc => acc.accountNumber === selectedAccount)?.accountDevise || '',
        beneficiaryName: accounts.find(acc => acc.accountNumber === beneficiaryNumber)?.accountName || '',
        beneficiaryAccount: beneficiaryNumber,
        accountType: accounts.find(acc => acc.accountNumber === beneficiaryNumber)?.accountType || '',
        amount: amount,
        reason: reason,
        remainingBalance
    };

    return (
        <div className="transaction-form-container">
            <div className="transaction-form-box">
                {/* <StepIndicator currentStep={currentStep} />*/}
                <h2 className="transaction-form-title">Transaction Bancaire</h2>
                <form className="transaction-form">
                    {/* Sélection du compte */}
                    <div className="form-group">
                        <label>Compte de l'institution</label>

                        <Button className="btn-select" variant="outline-light" onClick={() => setShowAccountModal(true)}>
                            {selectedAccount ? `Compte: ${selectedAccount}` : 'Sélectionner le compte'}
                        </Button>
                        <SelectAccountModal
                            showModal={showAccountModal}
                            setShowModal={setShowAccountModal}
                            accounts={accounts}
                            selectedAccount={selectedAccount}
                            setSelectedAccount={setSelectedAccount}
                        />
                    </div>

                    {/* Sélection du bénéficiaire */}
                    <div className="form-group">
                        <label>Numéro du bénéficiaire</label>
                        <Button className="btn-select" variant="outline-light" onClick={() => setShowBeneficiaryModal(true)}>
                            {beneficiaryNumber ? `Bénéficiaire: ${beneficiaryNumber}` : 'Sélectionner le bénéficiaire'}
                        </Button>
                    </div>

                    {/* Montant */}
                    <div className="form-group">
                        <label>Montant de la transaction</label>
                        <input
                            type="number"
                            min="1"
                            className={`form-control ${!amount ? 'input-error' : ''}`}
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Entrez le montant"
                        />
                    </div>
                    {/* Raison */}
                    <div className="form-group">
                        <label>Raison</label>
                        <input
                            type="text"
                            className="form-control"
                            value={reason}
                            onChange={(e) => setreason(e.target.value)}
                            placeholder="Exemple : Paiement facture"
                        />
                    </div>

                    {/* Boutons à droite */}
                    <div className="form-actions">
                        <Button className="btn-cancel" variant="secondary" onClick={handleCancelTransaction}>
                            <i className="fas fa-times"></i> Annuler
                        </Button>
                        <Button className="btn-cancel" variant="secondary" onClick={handleConfirmTransaction}>
                            <i className="fas fa-check"></i> Confirmer
                        </Button>
                    </div>
                </form>
            </div>


            {/* Modal pour saisir le numéro du bénéficiaire */}
            <Modal show={showBeneficiaryModal} onHide={() => setShowBeneficiaryModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Entrez le numéro du bénéficiaire</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input
                        type="text"
                        className="form-control"
                        value={beneficiaryNumber}
                        onChange={(e) => setBeneficiaryNumber(e.target.value)}
                        placeholder="Exemple: 07XXXXXXXX"
                    />
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={() => setShowBeneficiaryModal(false)}>
                        Valider
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Modal récapitulatif */}
            <RecapTransferModal
                show={showSummaryModal}
                onClose={() => setShowSummaryModal(false)}
                onEdit={() => setShowSummaryModal(false)}
                onConfirm={handleValidateTransaction}
                transferData={transferData}
                loading={loading}
            />

        </div>
    );
};

export default TransactionForm;
