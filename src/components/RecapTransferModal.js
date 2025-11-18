import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const RecapTransferModal = ({
  show,
  onClose,
  onConfirm,
  transferData,
  onEdit,
  loading
}) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.3 }}
        >
          <Modal
            show
            onHide={onClose}
            centered
            contentClassName="rounded-4 overflow-hidden shadow-lg border-0"
            aria-labelledby="recap-modal-title"
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
                padding: '25px',
                borderRadius: '12px',
              }}
            >
              <Modal.Header
                closeButton
                className="border-0"
                style={{ backgroundColor: 'transparent' }}
              >
                <Modal.Title
                  className="w-100 text-center"
                  style={{ fontWeight: 'bold', color: '#333' }} id="recap-modal-title"
                >
                  🧾 Récapitulatif du virement
                </Modal.Title>
              </Modal.Header>

              <Modal.Body>
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '20px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    fontSize: '16px',
                    lineHeight: '1.7em',
                    color: '#333',
                  }}
                >
                  <p>
                    <strong>📤 Compte à débiter :</strong>
                    <br />
                    {transferData.fromAccountName} ({transferData.fromAccount})
                  </p>
                  ({transferData.accountType})
                  <p>
                    <strong>👤 Bénéficiaire :</strong>
                    <br />
                    {transferData.beneficiaryName}
                  </p>

                  <p>
                    <strong>💳 Numéro du bénéficiaire :</strong>
                    <br />
                    {transferData.beneficiaryAccount}
                  </p>

                  <p>
                    <strong>💰 Montant :</strong>
                    <br />
                    <span
                      style={{
                        color: '#2E8B57',
                        fontSize: '18px',
                        fontWeight: 'bold',
                      }}
                    >
                      {parseFloat(transferData.amount).toLocaleString('fr-FR', {
                        style: 'currency',
                        currency: transferData.currency,
                      })}
                    </span>

                  </p>

                  {transferData.reason && (
                    <p>
                      <strong>📝 Motif :</strong>
                      <br />
                      {transferData.reason}
                    </p>
                  )}

                  <p>
                    <strong>💼 Balance restante après virement :</strong>
                    <br />
                    <span
                      style={{
                        color: '#2E8B57',
                        fontSize: '18px',
                        fontWeight: 'bold',
                      }}
                    >
                      {transferData.remainingBalance} {transferData.currency}
                    </span>
                  </p>
                </div>
              </Modal.Body>

              <Modal.Footer className="d-flex justify-content-between border-0 mt-3">
                <Button variant="outline-primary" onClick={onEdit} disabled={loading}>
                  ✏️ Modifier
                </Button>

                <Button variant="success" onClick={onConfirm} disabled={loading}>
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Validation...
                    </>
                  ) : (
                    '✅ Valider'
                  )}
                </Button>
              </Modal.Footer>
            </div>
          </Modal>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RecapTransferModal;
