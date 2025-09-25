import React, { useEffect, useState, useContext } from 'react';
import { Row, Col, Alert, Container, Button, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import Product from '../components/Product';
import { fetchProducts, setSearchKeyword } from '../redux/slices/productSlice';
import Loader from '../components/Loader';
import { ThemeContext } from '../context/ThemeContext';
import { FaArrowRight, FaShoppingBag } from 'react-icons/fa';
import './HomeScreen.css';
import { extendedProducts, productCategories } from '../data/productData';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { keyword } = useParams();
  const { theme } = useContext(ThemeContext);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  
  // Get products and loading state from Redux
  const { filteredProducts, loading, error, searchKeyword } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    // If we have a keyword from URL params, use it for search
    if (keyword && keyword !== searchKeyword) {
      dispatch(setSearchKeyword(keyword));
    }
    
    // Fetch products - in a real implementation this would pass the keyword to backend
    dispatch(fetchProducts());
    
    // Set featured products and new arrivals from extended product data
    if (extendedProducts && extendedProducts.length > 0) {
      // Get products with highest ratings for featured section
      const topRated = [...extendedProducts]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
      setFeaturedProducts(topRated);
      
      // Get newest products for new arrivals section (using ID as a proxy for "newest")
      const newest = [...extendedProducts]
        .sort((a, b) => parseInt(b._id) - parseInt(a._id))
        .slice(0, 4);
      setNewArrivals(newest);
    }
  }, [dispatch, keyword, searchKeyword]);

  // For demo purposes, let's add extended products if the Redux store is empty
  useEffect(() => {
    if (!loading && filteredProducts.length === 0 && !error) {
      // This is a fallback for when we're using mock data
      dispatch({ 
        type: 'products/fetchProducts/fulfilled', 
        payload: extendedProducts.slice(0, 8) // Use first 8 products from our extended list
      });
    }
  }, [dispatch, loading, error, filteredProducts.length]);

  return (
    <Container fluid className="px-0">
      {/* Search Results Section - Moved to top */}
      {keyword && (
        <Container className="search-results-section mt-4">
          <h2 className="section-title">
            Search Results for "{keyword}"
          </h2>
          
          {filteredProducts.length === 0 ? (
            <Alert variant="info">
              No products found matching "{keyword}"
            </Alert>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <Product key={product._id} product={product} />
              ))}
            </div>
          )}
        </Container>
      )}

      {/* Only show Hero Section if we're not in search mode */}
      {!keyword && (
        <div className="hero-section" style={{ 
          backgroundImage: `url('backgrounds/home-${theme}-new.svg')`
        }}>
          <div className="hero-content">
            <h1 className="hero-title text-white">Discover Amazing Tech</h1>
            <p className="hero-description text-light">
              Find the best electronics gadgets for the best prices, with fast shipping and excellent customer service.
            </p>
            <Link to="/shop">
              <Button variant="primary" className="hero-button">
                Shop Now <FaShoppingBag className="ms-2" />
              </Button>
            </Link>
          </div>
        </div>
      )}
      
      {/* Categories Section - only show if not in search mode */}
      {!keyword && (
        <Container>
          <h2 className="section-title">Shop by Category</h2>
          
          <Row>
            {productCategories.slice(0, 4).map((category) => (
              <Col key={category.id} lg={3} md={6} sm={6} xs={12}>
                <Link to={`/category/${category.id}`} style={{ textDecoration: 'none' }}>
                  <div className="category-card">
                    <img 
                      src={category.imageUrl} 
                      alt={category.name} 
                      className="category-image" 
                    />
                    <div className="category-overlay">
                      <h3 className="category-name">{category.name}</h3>
                      <div className="category-description">{category.description}</div>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      )}
      
      {/* Featured Products Section - only show if not in search mode */}
      {!keyword && (
        <Container className="featured-section">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/shop" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>
          
          {loading ? (
            <Loader />
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <Product key={product._id} product={product} />
              ))}
            </div>
          )}
        </Container>
      )}
      
      {/* New Arrivals Section - only show if not in search mode */}
      {!keyword && (
        <Container className="featured-section">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <Link to="/shop/new" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>
          
          <div className="products-grid">
            {newArrivals.map((product) => (
              <Product key={product._id} product={product} />
            ))}
          </div>
        </Container>
      )}
    </Container>
  );
};

export default HomeScreen;
