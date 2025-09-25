import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';
import FormContainer from '../components/FormContainer';
import { login } from '../redux/slices/userSlice';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, userInfo } = useSelector((state) => state.user);

  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    // If user is already logged in, redirect
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    // Dispatch login
    dispatch(login({ email, password }));
  };

  // For demo purposes - to bypass backend
  const demoLoginHandler = () => {
    const demoUser = {
      _id: 'demo123',
      name: 'Demo User',
      email: 'demo@example.com',
      isAdmin: false,
      token: 'demotoken123'
    };
    localStorage.setItem('userInfo', JSON.stringify(demoUser));
    window.location.reload();
  };

  return (
    <div style={{ position: 'relative', minHeight: '80vh' }}>
      <BackButton style={{ position: 'relative', marginBottom: '15px' }} />
      <FormContainer>
      <h1>Sign In</h1>
      {error && <Alert variant='danger'>{error}</Alert>}
      {loading && <Loader />}
      <Form onSubmit={submitHandler}>
        <Form.Group controlId='email' className='mb-3'>
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type='email'
            placeholder='Enter email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId='password' className='mb-3'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Sign In
        </Button>
      </Form>

      <Row className='py-3'>
        <Col>
          New Customer?{' '}
          <Link to={redirect ? `/register?redirect=${redirect}` : '/register'}>
            Register
          </Link>
        </Col>
      </Row>

      <div className="border-top pt-3 mt-3">
        <Alert variant='info'>
          <p className='mb-1'>Since the backend is not fully connected yet, you can use our demo login:</p>
          <Button variant='outline-primary' onClick={demoLoginHandler}>
            Use Demo Account
          </Button>
        </Alert>
      </div>
    </FormContainer>
    </div>
  );
};

export default LoginScreen;
