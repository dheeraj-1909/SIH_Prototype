// src/pages/RetailerLoginPage.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // 1. Link ko yahan import karein
import './AuthPage.css'; 

const RetailerLoginPage = () => {
    
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Retailer login logic yahan likha jayega!');
    };

    return (
        <div className="auth-body">
            <div className="auth-container">
                <h2>Retailer Login</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="retailerId">Retailer ID / Email</label>
                        <input 
                            type="text" 
                            id="retailerId" 
                            placeholder="Enter your ID or Email" 
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            placeholder="Enter your password" 
                            required 
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Login
                    </button>
                </form>
                
                {/* 2. Form ke neeche Sign Up ka link add karein */}
                <p className="toggle-text">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>

            </div>
        </div>
    );
};

export default RetailerLoginPage;