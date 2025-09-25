import React from 'react';
import { Image } from 'react-bootstrap';

const PaymentIcon = ({ type, width = '40px', className = '' }) => {
  let iconSrc = '';
  
  switch (type) {
    case 'PayPal':
      iconSrc = 'https://cdn.cdnlogo.com/logos/p/39/paypal.svg';
      break;
    case 'CreditCard':
      iconSrc = 'https://cdn.cdnlogo.com/logos/m/34/mastercard.svg';
      break;
    case 'UPI':
      iconSrc = 'https://cdn.cdnlogo.com/logos/u/23/upi.svg';
      break;
    case 'PhonePe':
      iconSrc = 'https://cdn.cdnlogo.com/logos/p/50/phonepe.svg';
      break;
    case 'GooglePay':
      iconSrc = 'https://cdn.cdnlogo.com/logos/g/40/google-pay.svg';
      break;
    default:
      iconSrc = 'https://cdn.cdnlogo.com/logos/p/39/paypal.svg';
  }
  
  return (
    <Image 
      src={iconSrc} 
      alt={`${type} icon`} 
      style={{ width: width }} 
      className={className}
    />
  );
};

export default PaymentIcon;
