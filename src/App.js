// /src/App.js
import React from "react";
import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import LoginBox from "./Views/LoginBox";
import Accueil from "./Views/Accueil";
import MainContent from "./Views/MainContent";
import PrivateRoute from "./PrivateRoute";
import { BalanceProvider } from "./components/BalanceContext";
import { AuthProvider } from "./contexts/AuthContext";

//
import TransactionForm from "./Views/TransactionForm";
import OtpPage from "./Views/OtpPage";
//import Transacts from "./Views/Transacts";
import SuccessPage from "./Views/SuccessPage";

const App = () => {
  return (
    <BalanceProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Route de login */}
            <Route path="/login" element={<LoginBox />} />

            {/* Routes protégées par authentification */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Layout />
                </PrivateRoute>
              }
            >
              {/* Redirige index vers Home */}
              <Route index element={<Navigate to="Accueil" />} />
              <Route path="Home" element={<MainContent />} />
              <Route path="accueil" element={<MainContent/>} />
              <Route path="accounts" element={<TransactionForm />} />
              <Route path="transfert" element={<TransactionForm />} />
              <Route path="/otp" element={<OtpPage />} />
              <Route path="/success" element={<SuccessPage />} />
              {/*<Route path="services" element={< Transacts/>} />
               D'autres routes protégées peuvent être ajoutées ici */}
            </Route>

            {/* Redirection pour toute autre route */}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </BalanceProvider>
  );
};

export default App;
