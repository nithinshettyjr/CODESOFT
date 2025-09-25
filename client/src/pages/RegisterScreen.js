import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';
import FormContainer from '../components/FormContainer';
import { register } from '../redux/slices/userSlice';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, userInfo } = useSelector((state) => state.user);

  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
    } else {
      dispatch(register({ name, email, password }));
    }
  };

  // For demo purposes - to bypass backend
  const demoRegisterHandler = () => {
    const demoUser = {
      _id: 'demo456',
      name: name || 'New User',
      email: email || 'newuser@example.com',
      isAdmin: false,
      token: 'demotoken456'
    };
    localStorage.setItem('userInfo', JSON.stringify(demoUser));
    window.location.reload();
  };

  return (
    <div style={{ position: 'relative', minHeight: '80vh' }}>
      <BackButton style={{ position: 'relative', marginBottom: '15px' }} />
      <FormContainer>
      <h1>Sign Up</h1>
      {message && <Alert variant='danger'>{message}</Alert>}
      {error && <Alert variant='danger'>{error}</Alert>}
      {loading && <Loader />}
      <Form onSubmit={submitHandler}>
        <Form.Group controlId='name' className='mb-3'>
          <Form.Label>Name</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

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

        <Form.Group controlId='confirmPassword' className='mb-3'>
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Confirm password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Register
        </Button>
      </Form>

      <Row className='py-3'>
        <Col>
          Have an Account?{' '}
          <Link to={redirect ? `/login?redirect=${redirect}` : '/login'}>
            Login
          </Link>
        </Col>
      </Row>

      <div className="border-top pt-3 mt-3">
        <Alert variant='info'>
          <p className='mb-1'>Since the backend is not fully connected yet, you can use our demo registration:</p>
          <Button variant='outline-primary' onClick={demoRegisterHandler}>
            Create Demo Account
          </Button>
        </Alert>
      </div>
    </FormContainer>
    </div>
  );
};

export default RegisterScreen;
