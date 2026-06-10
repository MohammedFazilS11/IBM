import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  const handleGetStarted = () => {
    setShowProducts(true);
  };

  return (
    <div className="app-container">
      {!showProducts ? (
        <div className="landing-page">
          <h1>Welcome to AutoWheelz</h1>
          <p>Drive Your Dream Car with Confidence</p>
          <button className="get-started-btn" onClick={handleGetStarted}>
            Explore Cars
          </button>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;