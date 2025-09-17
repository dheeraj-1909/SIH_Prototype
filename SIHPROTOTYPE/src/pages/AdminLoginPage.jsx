// src/pages/AdminLoginPage.jsx

import React from 'react';
import './AdminLoginPage.css'; // Hum purani CSS hi use kar sakte hain

const AdminLoginPage = () => {
    
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Admin login logic yahan likha jayega!');
    };

    return (
        <div className="auth-body">
            <div className="auth-container">
                <h2>Admin Login</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="adminId">Admin ID</label>
                        <input 
                            type="text" 
                            id="adminId" 
                            placeholder="Enter your Admin ID" 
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
            </div>
        </div>
    );
};

export default AdminLoginPage;