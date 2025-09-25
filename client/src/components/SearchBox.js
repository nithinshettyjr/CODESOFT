import React, { useState, useEffect } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchKeyword } from '../redux/slices/productSlice';

const SearchBox = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { keyword: urlKeyword } = useParams();
  const [keyword, setKeyword] = useState('');

  // Initialize search box with the URL keyword if present
  useEffect(() => {
    if (urlKeyword) {
      setKeyword(urlKeyword);
    }
  }, [urlKeyword]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      // Update Redux store
      dispatch(setSearchKeyword(keyword));
      // Navigate to search results
      navigate(`/search/${keyword}`);
      // Scroll to the top of the page
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      navigate('/');
    }
  };

  return (
    <Form onSubmit={submitHandler} className="d-flex search-form">
      <InputGroup>
        <Form.Control
          type='text'
          name='q'
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder='Search products...'
          className='search-input'
          aria-label="Search products"
        />
        <Button 
          type='submit' 
          variant='outline-success'
          className='search-button'
        >
          <i className='fas fa-search'></i>
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SearchBox;