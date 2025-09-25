import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Form, Button, Accordion, Card } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { FaFilter, FaSlidersH, FaTimes } from 'react-icons/fa';
import Product from '../components/Product';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';
import { ThemeContext } from '../context/ThemeContext';
import { extendedProducts, productCategories } from '../data/productData';
import './CatalogScreen.css';

const CatalogScreen = () => {
  const { theme } = useContext(ThemeContext);
  const dispatch = useDispatch();
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [inStock, setInStock] = useState(false);
  
  // Get unique brands from products
  const brands = [...new Set(extendedProducts.map(product => product.brand))].sort();
  
  // Initialize products
  useEffect(() => {
    setLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      setProducts(extendedProducts);
      setFilteredProducts(extendedProducts);
      setLoading(false);
    }, 500);
  }, []);
  
  // Apply filters
  useEffect(() => {
    if (products.length === 0) return;
    
    let filtered = [...products];
    
    // Filter by price range
    filtered = filtered.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(product => 
        selectedCategories.includes(product.category.toLowerCase())
      );
    }
    
    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => 
        selectedBrands.includes(product.brand)
      );
    }
    
    // Filter by stock
    if (inStock) {
      filtered = filtered.filter(product => product.countInStock > 0);
    }
    
    // Sort products
    switch (sortBy) {
      case 'price-low-high':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => parseInt(b._id) - parseInt(a._id));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        // Default sorting is by featured (we'll use a mix of rating and popularity)
        filtered.sort((a, b) => b.rating * b.numReviews - a.rating * a.numReviews);
    }
    
    setFilteredProducts(filtered);
  }, [products, priceRange, selectedCategories, selectedBrands, inStock, sortBy]);
  
  // Handle category selection
  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category.toLowerCase())) {
      setSelectedCategories(selectedCategories.filter(cat => cat !== category.toLowerCase()));
    } else {
      setSelectedCategories([...selectedCategories, category.toLowerCase()]);
    }
  };
  
  // Handle brand selection
  const handleBrandChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };
  
  // Reset all filters
  const resetFilters = () => {
    setPriceRange([0, 15000]);
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSortBy('featured');
    setInStock(false);
  };
  
  return (
    <Container fluid>
      <div className={`catalog-header ${theme === 'dark' ? 'dark' : 'light'}`}>
        <BackButton />
        <h1>Product Catalog</h1>
        <p>Discover our wide range of products</p>
      </div>
      
      <Container className="py-4">
        {/* Mobile filter button */}
        <div className="d-lg-none mb-3">
          <Button 
            variant={theme === 'dark' ? 'outline-light' : 'outline-dark'} 
            className="w-100"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? (
              <>Hide Filters <FaTimes className="ms-1" /></>
            ) : (
              <>Show Filters <FaFilter className="ms-1" /></>
            )}
          </Button>
        </div>
        
        <Row>
          {/* Filters sidebar */}
          <Col lg={3} className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
            <div className={`filters-container ${theme === 'dark' ? 'dark' : 'light'}`}>
              <div className="filters-header">
                <h3><FaSlidersH className="me-2" /> Filters</h3>
                <Button 
                  variant="link" 
                  className="reset-link"
                  onClick={resetFilters}
                >
                  Reset All
                </Button>
              </div>
              
              <Accordion defaultActiveKey={['0', '1', '2']} alwaysOpen className={theme === 'dark' ? 'dark' : 'light'}>
                {/* Price Range Filter */}
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Price Range</Accordion.Header>
                  <Accordion.Body>
                    <div className="price-slider">
                      <div className="price-range-display">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                      <Form.Range 
                        min={0}
                        max={15000}
                        step={100}
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      />
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
                
                {/* Categories Filter */}
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Categories</Accordion.Header>
                  <Accordion.Body>
                    <div className="filter-checkboxes">
                      {productCategories.map(category => (
                        <Form.Check
                          key={category.id}
                          type="checkbox"
                          id={`category-${category.id}`}
                          label={category.name}
                          checked={selectedCategories.includes(category.name.toLowerCase())}
                          onChange={() => handleCategoryChange(category.name)}
                          className="filter-checkbox"
                        />
                      ))}
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
                
                {/* Brands Filter */}
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Brands</Accordion.Header>
                  <Accordion.Body>
                    <div className="filter-checkboxes">
                      {brands.map(brand => (
                        <Form.Check
                          key={brand}
                          type="checkbox"
                          id={`brand-${brand}`}
                          label={brand}
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandChange(brand)}
                          className="filter-checkbox"
                        />
                      ))}
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
                
                {/* Availability Filter */}
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Availability</Accordion.Header>
                  <Accordion.Body>
                    <Form.Check
                      type="switch"
                      id="in-stock-switch"
                      label="Show only in stock"
                      checked={inStock}
                      onChange={() => setInStock(!inStock)}
                    />
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </Col>
          
          {/* Products grid */}
          <Col lg={9}>
            <div className="catalog-controls mb-4">
              <div className="results-count">
                {filteredProducts.length} products found
              </div>
              
              <div className="sort-by">
                <Form.Select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={theme === 'dark' ? 'dark' : ''}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Best Rating</option>
                </Form.Select>
              </div>
            </div>
            
            {loading ? (
              <div className="text-center py-5">
                <Loader />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="no-results">
                <h3>No Products Found</h3>
                <p>Try adjusting your filters to find products</p>
                <Button variant="outline-primary" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="catalog-products-grid">
                {filteredProducts.map((product) => (
                  <Product key={product._id} product={product} />
                ))}
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default CatalogScreen;