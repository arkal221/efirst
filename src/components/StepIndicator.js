import React from 'react';
import '../styles/StepIndicator.css'

const StepIndicator = ({ currentStep }) => {
  const steps = ['Saisie', 'Récapitulatif', 'Confirmation'];

  return (
    <div className="step-indicator">
      {steps.map((step, index) => (
        <div key={index} className={`step ${index === currentStep ? 'active' : ''}`}>
          <div className="step-number">{index + 1}</div>
          <div className="step-label">{step}</div>
          {index < steps.length - 1 && <div className="step-separator"></div>}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;
