import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Alert, Table, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, updateUserProfile } from '../redux/slices/userSlice';
import { getMyOrders } from '../redux/slices/orderSlice';
import Loader from '../components/Loader';
import PageBackground from '../components/PageBackground';
import { Link } from 'react-router-dom';

const UserDashboardScreen = () => {
  const dispatch = useDispatch();
  const { userInfo, loading: userLoading, error: userError, success } = useSelector((state) => state.user);
  const { orders, loading: orderLoading, error: orderError } = useSelector((state) => state.order);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (!userInfo) return;
    
    dispatch(getUserDetails('profile'));
    dispatch(getMyOrders());
    
    setName(userInfo.name || '');
    setEmail(userInfo.email || '');
  }, [dispatch, userInfo]);

  const submitHandler = (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    
    dispatch(updateUserProfile({ 
      name, 
      email, 
      password: password ? password : undefined 
    }));
  };

  return (
    <>
    <PageBackground />
    <Row>
      <Col md={3}>
        <Card className="mb-4">
          <Card.Header className="bg-primary text-white">
            <h4 className="mb-0">User Dashboard</h4>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="list-group list-group-flush">
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <i className="fas fa-user me-2"></i> My Profile
              </Button>
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <i className="fas fa-shopping-bag me-2"></i> My Orders
              </Button>
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'address' ? 'active' : ''}`}
                onClick={() => setActiveTab('address')}
              >
                <i className="fas fa-map-marker-alt me-2"></i> Shipping Addresses
              </Button>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header className="bg-secondary text-white">
            <h5 className="mb-0">Account Summary</h5>
          </Card.Header>
          <Card.Body>
            <div className="d-flex align-items-center mb-3">
              <div className="bg-primary rounded-circle text-white p-3 me-3">
                <i className="fas fa-user fa-2x"></i>
              </div>
              <div>
                <h5 className="mb-0">{userInfo?.name}</h5>
                <small className="text-muted">{userInfo?.email}</small>
              </div>
            </div>
            <div className="small">
              <p className="mb-1"><i className="fas fa-calendar me-2"></i> Member since: {userInfo?.createdAt ? new Date(userInfo.createdAt).toLocaleDateString() : 'N/A'}</p>
              <p className="mb-0"><i className="fas fa-shopping-cart me-2"></i> Orders: {orders?.length || 0}</p>
            </div>
          </Card.Body>
        </Card>
      </Col>

      <Col md={9}>
        {activeTab === 'profile' && (
          <Card className="mb-4">
            <Card.Header>
              <h4>My Profile</h4>
            </Card.Header>
            <Card.Body>
              {message && <Alert variant="danger">{message}</Alert>}
              {userError && <Alert variant="danger">{userError}</Alert>}
              {success && <Alert variant="success">Profile Updated Successfully</Alert>}
              {userLoading ? (
                <Loader />
              ) : (
                <Form onSubmit={submitHandler}>
                  <Form.Group controlId="name" className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    ></Form.Control>
                  </Form.Group>

                  <Form.Group controlId="email" className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    ></Form.Control>
                  </Form.Group>

                  <Form.Group controlId="password" className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    ></Form.Control>
                  </Form.Group>

                  <Form.Group controlId="confirmPassword" className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    ></Form.Control>
                  </Form.Group>

                  <Button type="submit" variant="primary">
                    Update Profile
                  </Button>
                </Form>
              )}
            </Card.Body>
          </Card>
        )}

        {activeTab === 'orders' && (
          <Card>
            <Card.Header>
              <h4>My Orders</h4>
            </Card.Header>
            <Card.Body>
              {orderLoading ? (
                <Loader />
              ) : orderError ? (
                <Alert variant="danger">{orderError}</Alert>
              ) : orders && orders.length === 0 ? (
                <Alert variant="info">You have no orders yet</Alert>
              ) : (
                <Table striped bordered hover responsive className="table-sm">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>DATE</th>
                      <th>TOTAL</th>
                      <th>PAID</th>
                      <th>DELIVERED</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders && orders.map((order) => (
                      <tr key={order._id}>
                        <td>{order._id}</td>
                        <td>{order.createdAt.substring(0, 10)}</td>
                        <td>${order.totalPrice.toFixed(2)}</td>
                        <td>
                          {order.isPaid ? (
                            order.paidAt.substring(0, 10)
                          ) : (
                            <i className="fas fa-times text-danger"></i>
                          )}
                        </td>
                        <td>
                          {order.isDelivered ? (
                            order.deliveredAt.substring(0, 10)
                          ) : (
                            <i className="fas fa-times text-danger"></i>
                          )}
                        </td>
                        <td>
                          <Link to={`/order/${order._id}`}>
                            <Button variant="light" size="sm">
                              Details
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        )}

        {activeTab === 'address' && (
          <Card>
            <Card.Header>
              <h4>Shipping Addresses</h4>
            </Card.Header>
            <Card.Body>
              <Alert variant="info">Manage your shipping addresses here.</Alert>
              {/* Address management will be implemented in the future */}
              <div className="text-center py-4">
                <p>You don't have any saved addresses yet.</p>
                <Button variant="primary">Add New Address</Button>
              </div>
            </Card.Body>
          </Card>
        )}
      </Col>
    </Row>
    </>
  );
};

export default UserDashboardScreen;
