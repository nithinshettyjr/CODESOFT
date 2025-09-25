import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Table, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { LinkContainer } from 'react-router-bootstrap';
import { getAdminDashboard } from '../redux/slices/adminSlice';
import Loader from '../components/Loader';
import PageBackground from '../components/PageBackground';
import Chart from 'chart.js/auto';

const AdminDashboardScreen = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { loading, error, dashboardData } = useSelector((state) => state.admin);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      dispatch(getAdminDashboard());
    }
  }, [dispatch, userInfo]);

  useEffect(() => {
    if (dashboardData && !loading) {
      // Create sales chart
      const ctx = document.getElementById('salesChart');
      if (ctx) {
        // Sample data - in a real app, this would come from API
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'Sales ($)',
              data: [1200, 1900, 1500, 2100, 1800, 2400],
              borderColor: 'rgba(0, 123, 255, 1)',
              backgroundColor: 'rgba(0, 123, 255, 0.1)',
              borderWidth: 2,
              fill: true,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      }

      // Create products chart
      const ctxPie = document.getElementById('productsChart');
      if (ctxPie) {
        // Sample data
        new Chart(ctxPie, {
          type: 'doughnut',
          data: {
            labels: ['Electronics', 'Clothing', 'Books', 'Home', 'Other'],
            datasets: [{
              data: [45, 25, 10, 15, 5],
              backgroundColor: [
                'rgba(0, 123, 255, 0.7)',
                'rgba(23, 162, 184, 0.7)',
                'rgba(40, 167, 69, 0.7)',
                'rgba(255, 193, 7, 0.7)',
                'rgba(108, 117, 125, 0.7)'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom'
              }
            }
          }
        });
      }
    }
  }, [dashboardData, loading]);

  if (!userInfo || !userInfo.isAdmin) {
    return <Alert variant="danger">You are not authorized to view this page</Alert>;
  }

  return (
    <>
    <PageBackground />
    <Row>
      <Col md={3}>
        <Card className="mb-4">
          <Card.Header className="bg-dark text-white">
            <h4 className="mb-0">Admin Dashboard</h4>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="list-group list-group-flush">
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                <i className="fas fa-tachometer-alt me-2"></i> Dashboard
              </Button>
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <i className="fas fa-shopping-cart me-2"></i> Orders
              </Button>
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                <i className="fas fa-box me-2"></i> Products
              </Button>
              <Button 
                variant="link" 
                className={`list-group-item list-group-item-action ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                <i className="fas fa-users me-2"></i> Users
              </Button>
              <LinkContainer to="/">
                <Button variant="link" className="list-group-item list-group-item-action">
                  <i className="fas fa-home me-2"></i> Back to Shop
                </Button>
              </LinkContainer>
            </div>
          </Card.Body>
        </Card>
      </Col>

      <Col md={9}>
        {loading ? (
          <Loader />
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <>
                <Row>
                  <Col md={3}>
                    <Card className="mb-4 text-white bg-primary">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="card-title">Total Sales</h6>
                            <h2 className="mb-0">${dashboardData?.totalSales?.toFixed(2) || 0}</h2>
                          </div>
                          <i className="fas fa-dollar-sign fa-2x opacity-50"></i>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="mb-4 text-white bg-success">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="card-title">Total Orders</h6>
                            <h2 className="mb-0">{dashboardData?.orderCount || 0}</h2>
                          </div>
                          <i className="fas fa-shopping-cart fa-2x opacity-50"></i>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="mb-4 text-white bg-info">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="card-title">Total Products</h6>
                            <h2 className="mb-0">{dashboardData?.productCount || 0}</h2>
                          </div>
                          <i className="fas fa-box fa-2x opacity-50"></i>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={3}>
                    <Card className="mb-4 text-white bg-warning">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="card-title">Total Users</h6>
                            <h2 className="mb-0">{dashboardData?.userCount || 0}</h2>
                          </div>
                          <i className="fas fa-users fa-2x opacity-50"></i>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row>
                  <Col md={8}>
                    <Card className="mb-4">
                      <Card.Header className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Sales Overview</h5>
                        <div>
                          <Button variant="outline-secondary" size="sm">Weekly</Button>{' '}
                          <Button variant="outline-secondary" size="sm" active>Monthly</Button>{' '}
                          <Button variant="outline-secondary" size="sm">Yearly</Button>
                        </div>
                      </Card.Header>
                      <Card.Body>
                        <div style={{ height: '300px' }}>
                          <canvas id="salesChart"></canvas>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="mb-4">
                      <Card.Header>
                        <h5 className="mb-0">Product Categories</h5>
                      </Card.Header>
                      <Card.Body>
                        <div style={{ height: '300px' }}>
                          <canvas id="productsChart"></canvas>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Card>
                  <Card.Header className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Recent Orders</h5>
                    <Button variant="primary" size="sm">View All Orders</Button>
                  </Card.Header>
                  <Card.Body>
                    {dashboardData?.recentOrders?.length > 0 ? (
                      <Table responsive hover>
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardData.recentOrders.map((order) => (
                            <tr key={order._id}>
                              <td>#{order._id.substring(0, 8)}</td>
                              <td>{order.user?.name || 'N/A'}</td>
                              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                              <td>${order.totalPrice.toFixed(2)}</td>
                              <td>
                                {order.isPaid ? (
                                  <span className="badge bg-success">Paid</span>
                                ) : (
                                  <span className="badge bg-warning">Pending</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    ) : (
                      <div className="text-center py-4">
                        <p className="mb-0">No recent orders</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </>
            )}

            {activeTab === 'orders' && (
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">All Orders</h5>
                  <div>
                    <input 
                      type="text" 
                      className="form-control form-control-sm" 
                      placeholder="Search orders..." 
                      style={{ width: '200px' }}
                    />
                  </div>
                </Card.Header>
                <Card.Body>
                  {/* Order table will be implemented with actual data fetching */}
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Paid</th>
                        <th>Delivered</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan="7" className="text-center">
                          Loading order data...
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            )}

            {activeTab === 'products' && (
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Product Management</h5>
                  <Button variant="primary" size="sm">
                    <i className="fas fa-plus me-2"></i> Add Product
                  </Button>
                </Card.Header>
                <Card.Body>
                  {/* Product management interface will be implemented */}
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan="7" className="text-center">
                          Loading product data...
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            )}

            {activeTab === 'users' && (
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">User Management</h5>
                  <input 
                    type="text" 
                    className="form-control form-control-sm" 
                    placeholder="Search users..." 
                    style={{ width: '200px' }}
                  />
                </Card.Header>
                <Card.Body>
                  {/* User management interface will be implemented */}
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan="6" className="text-center">
                          Loading user data...
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            )}
          </>
        )}
      </Col>
    </Row>
    </>
  );
};

export default AdminDashboardScreen;
