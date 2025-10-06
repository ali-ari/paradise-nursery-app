import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // For basic styling

const Navbar = ({ cartItemCount }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Paradise Nursery</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          Cart ({cartItemCount}) {/* Displays number of unique items */}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;