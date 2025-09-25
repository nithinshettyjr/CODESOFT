import React from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card } from 'react-bootstrap';

// Simplified mock products
const mockProducts = [
  {
    _id: '1',
    name: 'Airpods Wireless',
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434',
    price: 89.99
  },
  {
    _id: '2',
    name: 'iPhone 15 Pro',
    imageUrl: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a',
    price: 599.99
  },
  {
    _id: '3',
    name: 'Cannon EOS 80D',
    imageUrl: 'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5',
    price: 929.99
  },
  {
    _id: '4',
    name: 'Playstation 5',
    imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3',
    price: 399.99
  }
];

const SimpleHomeScreen = () => {
  return (
    <>
      <h1>Featured Products</h1>
      <Row>
        {mockProducts.map(product => (
          <Col sm={12} md={6} lg={4} xl={3} key={product._id}>
            <Card className='my-3 p-3 rounded'>
              <Card.Img src={product.imageUrl} variant='top' />
              <Card.Body>
                <Link to={`/product/${product._id}`}>
                  <Card.Title as='div'><strong>{product.name}</strong></Card.Title>
                </Link>
                <Card.Text as='h3'>${product.price}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default SimpleHomeScreen;
