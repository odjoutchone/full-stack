import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="hero bg-primary text-white text-center p-5" style={{ height: '400px' }}>
      <h1 className="display-4">WELCOME TO OUR RESTAURANT</h1>
      <p className="lead">The best spot for great food</p>
      <Link to="/login" className="btn btn-light btn-lg">Get Started</Link>
    </div>
  );
};

export default HomePage;
