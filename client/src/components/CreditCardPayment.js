import React, { useState } from 'react';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';
import PaymentIcon from './PaymentIcon';

const CreditCardPayment = ({ onPaymentComplete }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    
    // Basic validation
    if (!cardNumber || !expiry || !cvc || !name) {
      setError('Please fill all fields');
      return;
    }
    
    setIsProcessing(true);
    
    // Mock payment process
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentComplete({
        id: 'cc-' + Date.now(),
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        card: cardNumber.slice(-4)
      });
    }, 2000);
  };

  return (
    <div className="mt-3">
      <div className="mb-4 d-flex align-items-center">
        <PaymentIcon type="CreditCard" className="me-2" />
        <h5 className="mb-0">Credit Card Payment</h5>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Card Number</Form.Label>
          <Form.Control 
            type="text" 
            placeholder="1234 5678 9012 3456" 
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value.replace(/[^\d]/g, ''))}
            maxLength={16}
          />
        </Form.Group>
        
        <div className="d-flex gap-3">
          <Form.Group className="mb-3 flex-grow-1">
            <Form.Label>Expiry Date</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="MM/YY" 
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              maxLength={5}
            />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>CVC</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="123" 
              value={cvc}
              onChange={(e) => setCvc(e.target.value.replace(/[^\d]/g, ''))}
              maxLength={3}
            />
          </Form.Group>
        </div>
        
        <Form.Group className="mb-3">
          <Form.Label>Cardholder Name</Form.Label>
          <Form.Control 
            type="text" 
            placeholder="John Doe" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>
        
        <Button 
          type="submit" 
          variant="primary" 
          className="w-100" 
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : 'Pay Now'}
        </Button>
      </Form>
    </div>
  );
};

export default CreditCardPayment;
