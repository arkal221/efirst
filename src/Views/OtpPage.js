import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OtpPage = () => {
  const { state } = useLocation();
  const data = state?.transferData;

  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [expired, setExpired] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft <= 0) {
      if (!expired) {
        setExpired(true);
        toast.error('⏱️ Code OTP expiré. Veuillez redemander un nouveau code.', {
          position: 'top-center',
          autoClose: 6000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: 'colored',
        });
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, expired]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleValidation = () => {
    setIsLoading(true);
    setError(false);

    setTimeout(() => {
      setIsLoading(false);
      const codeCorrect = otpCode === '123456';

      if (codeCorrect) {
        setValidated(true);
        toast.success('✅ Code validé avec succès !', {
          position: 'top-center',
          autoClose: 3000,
          theme: 'colored',
        });

        setTimeout(() => {
          navigate('/success');
          setTimeout(() => navigate('/'), 3000);
        }, 1500);
      } else {
        setError(true);
        setOtpCode('');
        toast.error('❌ Code incorrect. Veuillez réessayer.', {
          position: 'top-center',
          autoClose: 4000,
          theme: 'colored',
        });
      }
    }, 2000);
  };

  return (
    <div className="container mt-5">
      <ToastContainer />
      <h2 className="text-center mb-4">🔐 Validation OTP</h2>

      <motion.div
        className="card shadow p-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p><strong>Bénéficiaire :</strong> {data?.beneficiaryName}</p>
        <p><strong>Montant :</strong> {data?.amount} {data.currency} </p>
        <p><strong>Compte à débiter :</strong> {data?.fromAccount}</p>

        {!validated && (
          <p className="text-end text-muted">
            ⏱️ Temps restant : <strong>{formatTime(timeLeft)}</strong>
          </p>
        )}

        <div className="form-group mt-3">
          <label>Entrez le code OTP :</label>
          <input
            type="text"
            className={`form-control ${error ? 'is-invalid' : ''}`}
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value)}
            placeholder="123456"
            disabled={isLoading || validated || expired}
          />
        </div>

        {!validated && (
          <button
            className="btn btn-success mt-3 w-100"
            onClick={handleValidation}
            disabled={isLoading || otpCode.length < 4 || expired}
          >
            {isLoading ? (
              <>
                <Spinner size="sm" animation="border" className="me-2" />
                Vérification...
              </>
            ) : (
              'Valider le code'
            )}
          </button>
        )}

        {validated && (
          <AnimatePresence>
            <motion.div
              className="text-center mt-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <h4 className="text-success fw-bold">✅ Code validé !</h4>
              <p className="text-muted">Redirection en cours...</p>
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
};

export default OtpPage;
