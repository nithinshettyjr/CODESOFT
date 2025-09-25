import React, { useContext } from 'react';
import { Container, Navbar, Nav, NavDropdown, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ThemeContext } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import SearchBox from './SearchBox';
import { logout } from '../redux/slices/userSlice';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { theme } = useContext(ThemeContext);
  
  const logoutHandler = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header>
      <Navbar bg={theme === 'light' ? 'light' : 'dark'} variant={theme === 'light' ? 'light' : 'dark'} expand="lg" collapseOnSelect className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/">MyShop</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/shop">
                <i className="fas fa-store me-1"></i> Shop
              </Nav.Link>
              <NavDropdown title="Categories" id="categories-dropdown">
                <NavDropdown.Item as={Link} to="/category/smartphones">Smartphones</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/computers">Computers & Laptops</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/audio">Audio</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/tvs">TVs & Home Theater</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/cameras">Cameras</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/shop">All Categories</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link as={Link} to="/shop/new">
                <i className="fas fa-bolt me-1"></i> New Arrivals
              </Nav.Link>
            </Nav>
            <div className="d-none d-md-block mx-auto">
              <SearchBox />
            </div>
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/cart">
                <i className="fas fa-shopping-cart"></i> Cart
              </Nav.Link>
              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">
                  <NavDropdown.Item as={Link} to="/dashboard">
                    <i className="fas fa-user-circle me-2"></i> Dashboard
                  </NavDropdown.Item>
                  {userInfo.isAdmin && (
                    <NavDropdown.Item as={Link} to="/admin/dashboard">
                      <i className="fas fa-user-shield me-2"></i> Admin Dashboard
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logoutHandler}>
                    <i className="fas fa-sign-out-alt me-2"></i> Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav.Link as={Link} to="/login">
                  <i className="fas fa-user"></i> Sign In
                </Nav.Link>
              )}
              <ThemeToggle />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
