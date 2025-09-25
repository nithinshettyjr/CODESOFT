import React, { useState, useEffect } from 'react';
import { Form, Button, Col, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../redux/slices/cartSlice';
import FormContainer from '../components/FormContainer';
import PaymentIcon from '../components/PaymentIcon';
import '../components/paymentMethods.css';

const PaymentScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;
  
  // Check if shipping address exists
  useEffect(() => {
    if (!shippingAddress || Object.keys(shippingAddress).length === 0) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);
  
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    // Dispatch action to save payment method to Redux store and localStorage
    dispatch(savePaymentMethod(paymentMethod));
    
    // Navigate to place order screen
    navigate('/placeorder');
  };

  return (
    <FormContainer>
      <h1>Payment Method</h1>
      <h3><p className="text-muted mb-4">Select your preferred payment method to continue</p></h3>
      <Form onSubmit={submitHandler}>
        <Form.Group>
          <Form.Label as='legend'>Select Method</Form.Label>
          <Col>
            <div className="payment-methods-container">
              {['PayPal', 'CreditCard', 'UPI', 'PhonePe', 'GooglePay'].map((method) => (
                <div 
                  key={method} 
                  className={`payment-method-item mb-3 p-3 border rounded ${paymentMethod === method ? 'border-primary' : ''}`}
                  onClick={() => setPaymentMethod(method)}
                  style={{ cursor: 'pointer' }}
                >
                  <Row className="align-items-center">
                    <Col xs={2}>
                      <Form.Check
                        type='radio'
                        id={method}
                        name='paymentMethod'
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className='mt-0'
                      />
                    </Col>
                    <Col xs={2}>
                      <PaymentIcon type={method} />
                    </Col>
                    <Col xs={8}>
                      <Form.Label htmlFor={method} className="mb-0 fw-bold">
                        {method === 'CreditCard' ? 'Credit Card' : 
                         method === 'GooglePay' ? 'Google Pay' : 
                         method}
                      </Form.Label>
                    </Col>
                  </Row>
                </div>
              ))}
            </div>
          </Col>
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Continue
        </Button>
      </Form>
    </FormContainer>
  );
};

export default PaymentScreen;
