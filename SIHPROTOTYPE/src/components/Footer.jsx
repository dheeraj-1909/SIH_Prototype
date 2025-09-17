import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="footer" className="footer-container">
            <div className="footer-content">
                <div className="footer-column">
                    <h3>Krishi-Mitra</h3>
                    <p>Transforming agricultural supply chains through technology and transparency.</p>
                    <div className="social-links">
                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#how-it-works">How It Works</a></li>
                        <li><a href="#features">Features</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h3>Contact Us</h3>
                    <p><i className="fas fa-map-marker-alt"></i> 123 Agriculture St, Farm District</p>
                    <p><i className="fas fa-phone"></i> +91 (555) 123-4567</p>
                    <p><i className="fas fa-envelope"></i> info@krishimitra.com</p>
                </div>
            </div>
            <div className="copyright">
                <p>© 2025 Krishi-Mitra. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;