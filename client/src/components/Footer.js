import React, { useContext } from 'react';
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const Footer = () => {
  const { theme } = useContext(ThemeContext);
  
  return (
    <footer className={`mt-5 ${theme === 'light' ? 'bg-light text-dark' : 'bg-dark text-white'}`}>
      <Container>
        <Row className="py-5">
          <Col md={3} sm={6}>
            <h5>MyShop</h5>
            <p className="mt-3 mb-4">Your one-stop destination for premium electronics at the best prices. We provide quality products with exceptional customer service.</p>
            <div className="social-icons">
              <a href="#" className={`me-3 ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className={`me-3 ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className={`me-3 ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className={`${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </Col>
          
          <Col md={3} sm={6} className="mt-4 mt-sm-0">
            <h5>Shop</h5>
            <ListGroup variant="flush" className="footer-links">
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>All Products</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Featured Items</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>New Arrivals</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Special Offers</Link>
              </ListGroup.Item>
            </ListGroup>
          </Col>
          
          <Col md={3} sm={6} className="mt-4 mt-md-0">
            <h5>Customer Service</h5>
            <ListGroup variant="flush" className="footer-links">
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Contact Us</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>FAQ</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Returns & Exchanges</Link>
              </ListGroup.Item>
              <ListGroup.Item className={`border-0 ps-0 py-1 ${theme === 'light' ? 'bg-light' : 'bg-dark'}`}>
                <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Shipping Information</Link>
              </ListGroup.Item>
            </ListGroup>
          </Col>
          
          <Col md={3} sm={6} className="mt-4 mt-md-0">
            <h5>Contact</h5>
            <div className="contact-info mt-3">
              <p><i className="fas fa-map-marker-alt me-2"></i> 1234 Main St, City, Country</p>
              <p><i className="fas fa-phone me-2"></i> +1 (555) 123-4567</p>
              <p><i className="fas fa-envelope me-2"></i> support@myshop.com</p>
            </div>
            <div className="newsletter">
              <h6 className="mt-3">Subscribe to our Newsletter</h6>
              <div className="d-flex mt-2">
                <input type="email" className="form-control" placeholder="Your Email" />
                <button className="btn btn-primary ms-2">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </Col>
        </Row>
        
        <hr className="mt-4 mb-3 bg-secondary" />
        
        <Row className="pb-3">
          <Col md={6}>
            <p className="mb-md-0">
              &copy; {new Date().getFullYear()} MyShop. All Rights Reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0">
              <Link to="/" className={`text-decoration-none me-3 ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Privacy Policy</Link>
              <Link to="/" className={`text-decoration-none me-3 ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Terms of Service</Link>
              <Link to="/" className={`text-decoration-none ${theme === 'light' ? 'text-dark' : 'text-white'}`}>Sitemap</Link>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
