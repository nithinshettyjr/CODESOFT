import React from 'react';

const MinimalPage = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>MyShop E-Commerce</h1>
      <p>This is a minimal page with no external dependencies.</p>
      <div style={{ margin: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <h2>Debug Information</h2>
        <p>React Version: {React.version}</p>
        <p>Current Date: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
};

export default MinimalPage;
