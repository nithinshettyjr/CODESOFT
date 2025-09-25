import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams, useLocation, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Form, Button, Card } from 'react-bootstrap';
import { addToCart, removeFromCart } from '../redux/slices/cartSlice';
import { formatPrice } from '../utils/formatPrice';
import BackButton from '../components/BackButton';

const CartScreen = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;
  const { userInfo } = useSelector((state) => state.user);

  const qty = location.search ? Number(location.search.split('=')[1]) : 1;

  useEffect(() => {
    if (id) {
      // Fetch product data and dispatch to Redux
      fetchProductAndAddToCart(id, qty);
    }
  }, [id, qty, dispatch]);
  
  // Mock products for testing
  const mockProducts = [
    {
      _id: '1',
      name: 'Airpods Wireless Bluetooth Headphones',
      imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434',
      price: 89.99,
      countInStock: 10,
    },
    {
      _id: '2',
      name: 'iPhone 15 Pro 256GB Memory',
      imageUrl: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a',
      price: 599.99,
      countInStock: 7,
    },
    {
      _id: '3',
      name: 'Cannon EOS 80D DSLR Camera',
      imageUrl: 'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5',
      price: 929.99,
      countInStock: 5,
    },
    {
      _id: '4',
      name: 'Sony Playstation 5',
      imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3',
      price: 399.99,
      countInStock: 11,
    }
  ];

  const fetchProductAndAddToCart = (id, qty) => {
    try {
      // Use mock data instead of API call
      const data = mockProducts.find(p => p._id === id);
      if (!data) {
        console.error('Product not found');
        return;
      }
      
      const item = {
        product: data._id,
        name: data.name,
        imageUrl: data.imageUrl,
        price: data.price,
        countInStock: data.countInStock,
        qty,
      };
      
      dispatch(addToCart(item));
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };
  
  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };
  
  const checkoutHandler = () => {
    if (userInfo) {
      navigate('/shipping');
    } else {
      navigate('/login?redirect=shipping');
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '80vh' }}>
      <BackButton style={{ position: 'relative', marginBottom: '15px' }} />
      <Row>
        <Col md={8}>
          <h1>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div>
            Your cart is empty <Link to='/'>Go Back</Link>
          </div>
        ) : (
          <ListGroup variant='flush'>
            {cartItems.map((item) => (
              <ListGroup.Item key={item.product}>
                <Row>
                  <Col md={2}>
                    <Image src={item.imageUrl} alt={item.name} fluid rounded />
                  </Col>
                  <Col md={3}>
                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                  </Col>
                  <Col md={2}>{formatPrice(item.price)}</Col>
                  <Col md={2}>
                    <Form.Control
                      as='select'
                      value={item.qty}
                      onChange={(e) => fetchProductAndAddToCart(item.product, Number(e.target.value))}
                    >
                      {[...Array(item.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Control>
                  </Col>
                  <Col md={2}>
                    <Button
                      type='button'
                      variant='light'
                      onClick={() => removeFromCartHandler(item.product)}
                    >
                      <i className='fas fa-trash'></i>
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      <Col md={4}>
        <Card>
          <ListGroup variant='flush'>
            <ListGroup.Item>
              <h2>
                Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)})
                items
              </h2>
              {formatPrice(cartItems
                .reduce((acc, item) => acc + item.qty * item.price, 0))}
            </ListGroup.Item>
            <ListGroup.Item>
              <Button
                type='button'
                className='btn-block'
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
    </div>
  );
};

export default CartScreen;
