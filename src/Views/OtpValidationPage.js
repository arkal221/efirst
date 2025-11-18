import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Form, Button, Spinner, Alert } from 'react-bootstrap';
import { CheckCircleFill } from 'react-bootstrap-icons';

const OtpValidationPage = ({ onSuccess }) => {
  const [otp, setOtp] = useState('');
  const [validating, setValidating] = useState(false);
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState('');

  const handleValidate = () => {
    if (!otp || otp.length < 4) {
      setError("Veuillez entrer un code OTP valide.");
      return;
    }

    setValidating(true);
    setError('');

    // Simuler une requête serveur
    setTimeout(() => {
      if (otp === '1234') {
        setValidated(true);
        setTimeout(() => {
          if (onSuccess) onSuccess(); // Naviguer ou exécuter une action après le succès
        }, 1500);
      } else {
        setError("OTP incorrect. Veuillez réessayer.");
        setValidated(false);
      }
      setValidating(false);
    }, 2000);
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light px-3">
      <div className="bg-white shadow p-4 rounded-4" style={{ width: '100%', maxWidth: 400 }}>
        <h4 className="text-center mb-3">🔐 Vérification OTP</h4>
        <p className="text-muted text-center">Entrez le code que vous avez reçu par SMS</p>

        <Form>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Code OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={validating || validated}
              className="text-center fw-bold fs-5"
              maxLength={6}
            />
          </Form.Group>

          {error && <Alert variant="danger">{error}</Alert>}

          <div className="d-grid">
            <Button variant="primary" onClick={handleValidate} disabled={validating || validated}>
              {validating ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" /> Vérification...
                </>
              ) : (
                'Valider'
              )}
            </Button>
          </div>
        </Form>

        <AnimatePresence>
          {validated && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center mt-4 text-success"
            >
              <CheckCircleFill size={50} />
              <div className="mt-2 fw-bold">Vérification réussie !</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OtpValidationPage;
