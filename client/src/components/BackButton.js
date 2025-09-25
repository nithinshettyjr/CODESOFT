import React, { useContext } from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import './BackButton.css';

/**
 * A reusable back button component that returns the user to the previous page
 * @param {Object} props Component properties
 * @param {string} props.className Additional CSS classes to apply
 * @param {Object} props.style Additional inline styles to apply
 */
const BackButton = ({ className = '', style = {} }) => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  
  const goBack = () => {
    navigate(-1); // Go back to the previous page in history
  };

  return (
    <Button
      variant={theme === 'dark' ? 'outline-light' : 'outline-dark'}
      onClick={goBack}
      className={`back-button ${className} ${theme}`}
      style={style}
      aria-label="Go back to previous page"
    >
      <FaArrowLeft className="me-1" style={theme === 'dark' ? {fontSize: '1.1rem'} : {}} /> Back
    </Button>
  );
};

export default BackButton;