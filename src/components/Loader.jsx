import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-pokeball animate-spin"></div>
      <p className="loader-text animate-pulse">Catching 'em all...</p>
    </div>
  );
};

export default Loader;
