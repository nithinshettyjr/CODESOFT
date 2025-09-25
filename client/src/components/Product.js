import React, { useContext } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import { ThemeContext } from '../context/ThemeContext';
import { formatPrice } from '../utils/formatPrice';
import './Product.css';
import { FaShoppingCart } from 'react-icons/fa';

const Product = ({ product }) => {
  const { theme } = useContext(ThemeContext);
  
  // Check if product is new (added in the last 14 days)
  const isNewProduct = () => {
    // This is a placeholder logic - in a real app, you'd use product creation date
    return product._id > '30'; // Just for demo, consider recent IDs as new products
  };
  
  return (
    <Card className={`product-card shadow p-0 ${theme === 'dark' ? 'dark' : 'light'}`}>
      <div className="product-image-container">
        <Link to={`/product/${product._id}`} className="product-image-link">
          <Card.Img 
            src={product.imageUrl} 
            variant='top' 
            className="product-image"
            style={{ 
              height: '220px', 
              objectFit: 'cover',
              width: '100%'
            }} 
          />
          
          {/* Category tag */}
          <div className="product-category-tag">
            {product.category}
          </div>
          
          {/* Quick add to cart button */}
          <button className={`quick-add-btn ${theme === 'dark' ? 'dark' : 'light'}`}>
            <FaShoppingCart />
          </button>
        </Link>
        
        {/* Product badges */}
        {product.countInStock < 5 && product.countInStock > 0 && (
          <div className="product-badge badge-low-stock">
            Low Stock
          </div>
        )}
        {product.countInStock === 0 && (
          <div className="product-badge badge-out-of-stock">
            Out of Stock
          </div>
        )}
        {isNewProduct() && (
          <div className="product-badge badge-new">
            New
          </div>
        )}
      </div>

      <Card.Body>
        <Link to={`/product/${product._id}`} className="product-title-link">
          <div className="product-title">
            {product.name}
          </div>
        </Link>

        <div className="product-rating">
          <Rating
            value={product.rating}
            text={`${product.numReviews} reviews`}
          />
        </div>

        <div className="product-price">{formatPrice(product.price)}</div>
        
        <div className="d-grid gap-2 mt-3">
          <Link to={`/product/${product._id}`}>
            <Button 
              variant="outline-primary" 
              className={`product-button ${theme === 'dark' ? 'dark' : 'light'}`}
            >
              View Details
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Product;
