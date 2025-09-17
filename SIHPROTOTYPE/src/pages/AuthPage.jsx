import React, { useState } from 'react';
import './AuthPage.css'; // CSS file ko import karna zaroori hai

const AuthPage = () => {
    // State to manage whether the form is in 'login' or 'signup' mode
    const [isLogin, setIsLogin] = useState(true);
    
    // State to display success or error messages
    const [message, setMessage] = useState({ text: '', type: '' });

    // State for form inputs (Controlled Components)
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id]: value
        }));
    };

    const clearMessages = () => setMessage({ text: '', type: '' });
    
    const showMessage = (text, type) => setMessage({ text, type });

    // Helper functions for localStorage
    const getUsers = () => {
        const users = localStorage.getItem("users");
        return users ? JSON.parse(users) : [];
    };

    const saveUsers = (users) => {
        localStorage.setItem("users", JSON.stringify(users));
    };

    const resetForm = () => {
        setFormData({ username: '', email: '', password: '', confirmPassword: '' });
    };

    // Function to toggle between login and signup
    const toggleForm = () => {
        setIsLogin(!isLogin);
        clearMessages();
        resetForm();
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        clearMessages();

        const { email, password, username, confirmPassword } = formData;
        
        if (isLogin) {
            // Login flow
            const users = getUsers();
            const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
            if (user) {
                showMessage(`Welcome back, ${user.username}!`, 'success');
                localStorage.setItem("currentUser", JSON.stringify(user));
                // Yahan aap user ko dashboard par redirect kar sakte hain
            } else {
                showMessage("Invalid email or password.", 'error');
            }
        } else {
            // Sign up flow
            if (!username) {
                showMessage("Please enter a username.", 'error');
                return;
            }
            if (password.length < 6) {
                showMessage("Password must be at least 6 characters.", 'error');
                return;
            }
            if (password !== confirmPassword) {
                showMessage("Passwords do not match.", 'error');
                return;
            }
            const users = getUsers();
            if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
                showMessage("Email is already registered.", 'error');
                return;
            }
            const newUser = { email: email.toLowerCase(), username, password };
            users.push(newUser);
            saveUsers(users);
            showMessage("Account created successfully! You can now sign in.", 'success');
            
            // 2 second ke baad form ko login mode mein switch kar dega
            setTimeout(() => {
                toggleForm();
            }, 2000);
        }
    };

    return (
        <div className="auth-body">
            <div className="auth-container">
                <h2>{isLogin ? 'Sign In' : 'Sign Up'}</h2>
                <form id="auth-form" onSubmit={handleSubmit}>
                    
                    {/* Conditional rendering for username field */}
                    {!isLogin && (
                        <div>
                            <label htmlFor="username">Username</label>
                            <input 
                                type="text" 
                                id="username" 
                                placeholder="Enter your username" 
                                value={formData.username}
                                onChange={handleInputChange}
                            />
                        </div>
                    )}

                    <div>
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            placeholder="you@example.com" 
                            required 
                            value={formData.email}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            placeholder="Enter your password" 
                            required 
                            value={formData.password}
                            onChange={handleInputChange}
                        />
                    </div>
                    
                    {/* Conditional rendering for confirm password field */}
                    {!isLogin && (
                        <div>
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input 
                                type="password" 
                                id="confirmPassword" 
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                            />
                        </div>
                    )}

                    <button type="submit" className="submit-btn">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <p className="toggle-text">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={toggleForm}>
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>

                {/* Display success or error messages */}
                {message.text && <p className={`message ${message.type}`}>{message.text}</p>}
            </div>
        </div>
    );
};

export default AuthPage;