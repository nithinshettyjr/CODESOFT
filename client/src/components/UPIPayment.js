import React, { useState } from 'react';
import { Form, Button, InputGroup, Alert } from 'react-bootstrap';
import PaymentIcon from './PaymentIcon';

const UPIPayment = ({ type = 'UPI', onPaymentComplete }) => {
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  
  const displayName = type === 'UPI' ? 'UPI' : 
                      type === 'PhonePe' ? 'PhonePe' : 
                      type === 'GooglePay' ? 'Google Pay' : 'UPI';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    
    // Basic validation
    if (!upiId || !upiId.includes('@')) {
      setError('Please enter a valid UPI ID');
      return;
    }
    
    setIsProcessing(true);
    
    // Mock payment process
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentComplete({
        id: `${type.toLowerCase()}-${Date.now()}`,
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        upiId: upiId
      });
    }, 2000);
  };

  return (
    <div className="mt-3">
      <div className="mb-4 d-flex align-items-center">
        <PaymentIcon type={type} className="me-2" />
        <h5 className="mb-0">{displayName} Payment</h5>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>UPI ID</Form.Label>
          <InputGroup>
            <Form.Control 
              type="text" 
              placeholder="yourname@upi" 
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </InputGroup>
          <Form.Text className="text-muted">
            Enter your UPI ID in the format yourname@bankname
          </Form.Text>
        </Form.Group>
        
        <Button 
          type="submit" 
          variant="primary" 
          className="w-100" 
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : `Pay with ${displayName}`}
        </Button>
      </Form>
    </div>
  );
};

export default UPIPayment;
