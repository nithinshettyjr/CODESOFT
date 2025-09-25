import React, { useContext } from 'react';
import { Button } from 'react-bootstrap';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <Button 
      variant={theme === 'light' ? 'outline-dark' : 'outline-light'}
      size="sm"
      className="theme-toggle-btn ms-2"
      onClick={toggleTheme}
      style={{ border: '2px solid', fontWeight: 'bold' }}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === 'light' ? (
        <i className="fas fa-moon"></i>
      ) : (
        <i className="fas fa-sun"></i>
      )}
    </Button>
  );
};

export default ThemeToggle;
