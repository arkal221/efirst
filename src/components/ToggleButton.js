import React from 'react';
import { Button } from "react-bootstrap";

function ToggleButton({ toggleSidebar }) {
  return (
    <Button variant="primary" onClick={toggleSidebar}>
      ☰ Menu
    </Button>
  );
}

export default ToggleButton;
