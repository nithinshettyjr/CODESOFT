import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card, Button, Alert, Form } from 'react-bootstrap';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import Loader from '../components/Loader';
import PaymentIcon from '../components/PaymentIcon';
import CreditCardPayment from '../components/CreditCardPayment';
import UPIPayment from '../components/UPIPayment';
import PageBackground from '../components/PageBackground';
import { formatPrice } from '../utils/formatPrice';

const OrderScreen = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activePaymentComponent, setActivePaymentComponent] = useState(null);
  const [paypalClientId, setPaypalClientId] = useState('');

  useEffect(() => {
    // Get PayPal client ID
    const getPaypalClientId = async () => {
      try {
        const { data: clientId } = await axios.get('/api/config/paypal');
        setPaypalClientId(clientId);
      } catch (error) {
        console.error('Error fetching PayPal client ID:', error);
        setPaypalClientId('sb'); // Fallback to sandbox
      }
    };

    // Get order from localStorage
    const getOrder = () => {
      try {
        const orders = localStorage.getItem('orders') 
          ? JSON.parse(localStorage.getItem('orders')) 
          : [];
        
        const foundOrder = orders.find(o => o._id === id);
        
        if (foundOrder) {
          setOrder(foundOrder);
        } else {
          setError('Order not found');
        }
        setLoading(false);
      } catch (error) {
        setError('Error fetching order');
        setLoading(false);
      }
    };
    
    getPaypalClientId();
    getOrder();
  }, [id]);

  // Pay order handler with PayPal details
  const payOrderHandler = (paymentDetails = {}) => {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const paymentResult = {
      id: paymentDetails.id || 'pp-' + Date.now(),
      status: 'COMPLETED',
      update_time: new Date().toISOString(),
      email_address: localStorage.getItem('userInfo') 
        ? JSON.parse(localStorage.getItem('userInfo')).email 
        : 'user@example.com'
    };
    
    const updatedOrders = orders.map(o => {
      if (o._id === id) {
        return { 
          ...o, 
          isPaid: true, 
          paidAt: new Date().toISOString(),
          paymentResult
        };
      }
      return o;
    });
    
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setOrder(prev => ({ 
      ...prev, 
      isPaid: true, 
      paidAt: new Date().toISOString(),
      paymentResult
    }));
  };

  // Mock deliver order handler
  const deliverOrderHandler = () => {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const updatedOrders = orders.map(o => {
      if (o._id === id) {
        return { ...o, isDelivered: true, deliveredAt: new Date().toISOString() };
      }
      return o;
    });
    
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setOrder(prev => ({ ...prev, isDelivered: true, deliveredAt: new Date().toISOString() }));
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <Alert variant='danger'>{error}</Alert>;
  }

  return order ? (
    <>
      <PageBackground />
      <h1>Order {order._id}</h1>
      <Row>
        <Col md={8}>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h2>Shipping</h2>
              <p>
                <strong>Name: </strong> {localStorage.getItem('userInfo') 
                  ? JSON.parse(localStorage.getItem('userInfo')).name 
                  : 'User'}
              </p>
              <p>
                <strong>Email: </strong>{' '}
                <a href={`mailto:${localStorage.getItem('userInfo') 
                  ? JSON.parse(localStorage.getItem('userInfo')).email 
                  : 'user@example.com'}`}>
                  {localStorage.getItem('userInfo') 
                    ? JSON.parse(localStorage.getItem('userInfo')).email 
                    : 'user@example.com'}
                </a>
              </p>
              <p>
                <strong>Address: </strong>
                {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                {order.shippingAddress.postalCode},{' '}
                {order.shippingAddress.country}
              </p>
              {order.isDelivered ? (
                <Alert variant='success'>
                  Delivered on {new Date(order.deliveredAt).toLocaleString()}
                </Alert>
              ) : (
                <Alert variant='danger'>Not Delivered</Alert>
              )}
            </ListGroup.Item>

            <ListGroup.Item>
              <h2>Payment Method</h2>
              <p>
                <strong>Method: </strong>
                {order.paymentMethod}
              </p>
              {order.isPaid ? (
                <Alert variant='success'>
                  Paid on {new Date(order.paidAt).toLocaleString()}
                  {order.paymentResult && (
                    <div className="mt-2">
                      <small>
                        <p>Payment ID: {order.paymentResult.id}</p>
                        <p>Status: {order.paymentResult.status}</p>
                        {order.paymentResult.email_address && (
                          <p>Email: {order.paymentResult.email_address}</p>
                        )}
                      </small>
                    </div>
                  )}
                </Alert>
              ) : (
                <Alert variant='danger'>Not Paid</Alert>
              )}
            </ListGroup.Item>

            <ListGroup.Item>
              <h2>Order Items</h2>
              {order.orderItems.length === 0 ? (
                <Alert variant='info'>Order is empty</Alert>
              ) : (
                <ListGroup variant='flush'>
                  {order.orderItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row>
                        <Col md={1}>
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fluid
                            rounded
                          />
                        </Col>
                        <Col>
                          <Link to={`/product/${item.product}`}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4}>
                          {item.qty} x {formatPrice(item.price)} = {formatPrice(item.qty * item.price)}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={4}>
          <Card>
            <ListGroup variant='flush'>
              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>{formatPrice(order.itemsPrice)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>{formatPrice(order.shippingPrice)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Tax</Col>
                  <Col>{formatPrice(order.taxPrice)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col>{formatPrice(order.totalPrice)}</Col>
                </Row>
              </ListGroup.Item>
              
              {!order.isPaid && (
                <ListGroup.Item>
                  {paymentError && <Alert variant='danger'>{paymentError}</Alert>}
                  {paymentSuccess && <Alert variant='success'>Payment successful! Processing your order.</Alert>}
                  
                  {!activePaymentComponent && !paymentSuccess && (
                    <div>
                      <h5 className="mb-3">Choose Payment Method</h5>
                      
                      {order.paymentMethod === 'PayPal' && (
                        <Button 
                          variant="outline-primary" 
                          className="mb-3 d-flex align-items-center justify-content-between w-100" 
                          onClick={() => setActivePaymentComponent('PayPal')}
                        >
                          <span>Pay with PayPal</span>
                          <PaymentIcon type="PayPal" width="60px" />
                        </Button>
                      )}
                      
                      {order.paymentMethod === 'CreditCard' && (
                        <Button 
                          variant="outline-primary" 
                          className="mb-3 d-flex align-items-center justify-content-between w-100" 
                          onClick={() => setActivePaymentComponent('CreditCard')}
                        >
                          <span>Pay with Credit Card</span>
                          <PaymentIcon type="CreditCard" width="60px" />
                        </Button>
                      )}
                      
                      {order.paymentMethod === 'UPI' && (
                        <Button 
                          variant="outline-primary" 
                          className="mb-3 d-flex align-items-center justify-content-between w-100" 
                          onClick={() => setActivePaymentComponent('UPI')}
                        >
                          <span>Pay with UPI</span>
                          <PaymentIcon type="UPI" width="60px" />
                        </Button>
                      )}
                      
                      {order.paymentMethod === 'PhonePe' && (
                        <Button 
                          variant="outline-primary" 
                          className="mb-3 d-flex align-items-center justify-content-between w-100" 
                          onClick={() => setActivePaymentComponent('PhonePe')}
                        >
                          <span>Pay with PhonePe</span>
                          <PaymentIcon type="PhonePe" width="60px" />
                        </Button>
                      )}
                      
                      {order.paymentMethod === 'GooglePay' && (
                        <Button 
                          variant="outline-primary" 
                          className="mb-3 d-flex align-items-center justify-content-between w-100" 
                          onClick={() => setActivePaymentComponent('GooglePay')}
                        >
                          <span>Pay with Google Pay</span>
                          <PaymentIcon type="GooglePay" width="60px" />
                        </Button>
                      )}
                    </div>
                  )}
                  
                  {activePaymentComponent === 'PayPal' && !paymentSuccess && (
                    <>
                      <Button 
                        variant="link" 
                        className="d-flex align-items-center mb-3 p-0" 
                        onClick={() => setActivePaymentComponent(null)}
                      >
                        <i className="fas fa-arrow-left me-2"></i> Back to payment methods
                      </Button>
                      
                      <PayPalScriptProvider options={{ 
                        "client-id": paypalClientId || "sb", // 'sb' is for sandbox environment
                        currency: "USD"
                      }}>
                        <PayPalButtons 
                          style={{ layout: "vertical" }}
                          createOrder={(data, actions) => {
                            return actions.order.create({
                              purchase_units: [
                                {
                                  amount: {
                                    value: order.totalPrice,
                                  },
                                  description: `Order #${order._id}`
                                },
                              ],
                            });
                          }}
                          onApprove={(data, actions) => {
                            return actions.order.capture().then((details) => {
                              setPaymentSuccess(true);
                              payOrderHandler({
                                id: details.id,
                                status: details.status,
                                update_time: details.update_time,
                                email_address: details.payer.email_address
                              });
                            }).catch(err => {
                              setPaymentError('Payment failed. Please try again.');
                            });
                          }}
                          onError={(err) => {
                            setPaymentError('An error occurred with your payment. Please try again.');
                            console.error('PayPal error:', err);
                          }}
                        />
                      </PayPalScriptProvider>
                    </>
                  )}
                  
                  {activePaymentComponent === 'CreditCard' && !paymentSuccess && (
                    <>
                      <Button 
                        variant="link" 
                        className="d-flex align-items-center mb-3 p-0" 
                        onClick={() => setActivePaymentComponent(null)}
                      >
                        <i className="fas fa-arrow-left me-2"></i> Back to payment methods
                      </Button>
                      <CreditCardPayment 
                        onPaymentComplete={(details) => {
                          setPaymentSuccess(true);
                          payOrderHandler(details);
                        }} 
                      />
                    </>
                  )}
                  
                  {(activePaymentComponent === 'UPI' || 
                    activePaymentComponent === 'PhonePe' || 
                    activePaymentComponent === 'GooglePay') && !paymentSuccess && (
                    <>
                      <Button 
                        variant="link" 
                        className="d-flex align-items-center mb-3 p-0" 
                        onClick={() => setActivePaymentComponent(null)}
                      >
                        <i className="fas fa-arrow-left me-2"></i> Back to payment methods
                      </Button>
                      <UPIPayment 
                        type={activePaymentComponent}
                        onPaymentComplete={(details) => {
                          setPaymentSuccess(true);
                          payOrderHandler(details);
                        }} 
                      />
                    </>
                  )}
                </ListGroup.Item>
              )}
              
              {order.isPaid && !order.isDelivered && (
                <ListGroup.Item>
                  <Button
                    type='button'
                    className='btn btn-block w-100'
                    onClick={deliverOrderHandler}
                  >
                    Mark As Delivered
                  </Button>
                </ListGroup.Item>
              )}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  ) : null;
};

export default OrderScreen;
