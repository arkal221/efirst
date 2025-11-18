// /src/Layout.js
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Container, Row, Col, Offcanvas, Button } from "react-bootstrap";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ToggleButton from "./components/ToggleButton";

import "./AppLayout.css";

//
import useIsMobile from "./hooks/useIsMobile";
import useDarkMode from "./hooks/useDarkMode";

const Layout = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const isMobile = useIsMobile(); // ← ici

  const handleClose = () => setShowSidebar(false);
  const handleShow = () => setShowSidebar(true);

  const { darkMode, toggleDarkMode } = useDarkMode();

  const location = useLocation();

  return (
    <Container fluid>
      {/* Bouton menu visible uniquement sur mobile */}
      {isMobile && (
        <Row className="bg-light border-bottom p-2 d-md-none justify-content-between">
          <Col>
            <ToggleButton toggleSidebar={handleShow} />
          </Col>
          <Col className="text-end">
            <Button variant="outline-secondary" onClick={toggleDarkMode}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </Button>
          </Col>
        </Row>
      )}

      <Row className="vh-100">
        {/* Sidebar Desktop */}
        {!isMobile && (
          <Col
            md={3}
            lg={2}
            className="d-none d-md-block border-end"
          >
            <Sidebar />

            <div className="mt-3 text-center">
              <Button
                variant={darkMode ? "light" : "dark"}
                size="sm"
                onClick={toggleDarkMode}
              >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </Button>
            </div>

          </Col>
        )}

        {/* Sidebar Mobile - Offcanvas */}
        {isMobile && (
          <Offcanvas show={showSidebar} onHide={handleClose} responsive="md" className="sidebar-offcanvas" placement="start">
            <Offcanvas.Header closeButton>
              {/**<Offcanvas.Title>🏦 Ma Banque</Offcanvas.Title> */}
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Sidebar onLinkClick={handleClose} />
            </Offcanvas.Body>
          </Offcanvas>
        )}

        {/* Main content */}
        <Col className="p-4 main">
          <AnimatePresence mode="wait">
            <Header />
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </Col>

      </Row>
    </Container>
  );
};

export default Layout;
