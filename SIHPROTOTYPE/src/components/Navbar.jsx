import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-header">
      <nav className="navbar">
        <div className="logo">
          <i className="fas fa-leaf"></i>
          <h1>Krishi-Mitra</h1>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
        
          <li><a href="/#footer">Mandi Price</a></li>
        </ul>
        <Link to="/signup">
            <button className="btn btn-primary">Sign In</button>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;