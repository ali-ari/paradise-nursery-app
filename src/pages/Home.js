import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const backgroundStyle = {
    backgroundImage: "url('/images/plants.jpeg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  };

  return (
    <div className="home-page" style={backgroundStyle}>
      <h1>Welcome to Paradise Nursery 🌿</h1>
      <p>Your one-stop shop for aromatic and medicinal plants.</p>
      <Link to="/products">
        <button className="btn-primary">Get Started</button>
      </Link>
    </div>
  );
};

export default Home;
