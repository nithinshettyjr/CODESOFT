import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const PageBackground = () => {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);
  
  // Define background images for each route
  const getBackgroundImage = () => {
    const path = location.pathname;
    
    // Different backgrounds for different routes
    if (path === '/') {
      return theme === 'dark' 
        ? `${process.env.PUBLIC_URL}/backgrounds/home-dark-new.svg`
        : `${process.env.PUBLIC_URL}/backgrounds/home-light-new.svg`;
    } else if (path.includes('/product')) {
      return `${process.env.PUBLIC_URL}/backgrounds/product-${theme}.svg`;
    } else if (path.includes('/cart')) {
      return `${process.env.PUBLIC_URL}/backgrounds/cart-${theme}.svg`;
    } else if (path === '/login') {
      return `${process.env.PUBLIC_URL}/backgrounds/login-${theme}.svg`;
    } else if (path === '/register') {
      return `${process.env.PUBLIC_URL}/backgrounds/register-${theme}.svg`;
    } else if (path === '/shipping') {
      return `${process.env.PUBLIC_URL}/backgrounds/shipping-${theme}.svg`;
    } else if (path === '/payment') {
      return `${process.env.PUBLIC_URL}/backgrounds/payment-${theme}.svg`;
    } else if (path === '/placeorder') {
      return `${process.env.PUBLIC_URL}/backgrounds/placeorder-${theme}.svg`;
    } else if (path.includes('/order')) {
      return `${process.env.PUBLIC_URL}/backgrounds/order-${theme}.svg`;
    }
    
    // Default background for other routes
    return `${process.env.PUBLIC_URL}/backgrounds/default-${theme}.svg`;
  };
  
  const backgroundStyle = {
    backgroundImage: `url(${getBackgroundImage()})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: theme === 'dark' ? 0.25 : 0.3, // Increased opacity for light theme to make it more visible
  };
  
  return <div className="page-background" style={backgroundStyle}></div>;
};

export default PageBackground;
