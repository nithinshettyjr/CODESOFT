import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../context/ThemeContext';
import './Rating.css';

const Rating = ({ value, text, size }) => {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className={`rating star-${size}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className="star-container">
          <i
            className={`
              star
              ${value >= star 
                ? 'fas fa-star star-filled' 
                : value >= star - 0.5 
                ? 'fas fa-star-half-alt star-half'
                : 'far fa-star star-empty'}
            `}
          ></i>
        </span>
      ))}
      <span className={`review-count ${theme === 'dark' ? 'dark' : ''}`}>
        {text && text}
      </span>
    </div>
  );
};

Rating.defaultProps = {
  size: 'md',
};

Rating.propTypes = {
  value: PropTypes.number.isRequired,
  text: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

export default Rating;
