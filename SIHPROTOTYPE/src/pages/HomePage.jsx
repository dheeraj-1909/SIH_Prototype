import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './HomePage.css';

const HomePage = () => {
    return (
        <>
            <section className="hero">
                 <div className="flex justify-center gap-6 mt-4">
                     <Link to="/admin-login" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg shadow-lg bg-green-600 text-white font-semibold hover:bg-green-700 transform hover:scale-105 transition duration-300 ease-in-out ...">
                        <i className="fas fa-user-shield"></i> Admin Login
                    </Link>
                   
                   
                      <Link to="/retailer-login" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg shadow-lg bg-green-600 text-white font-semibold hover:bg-green-700 transform hover:scale-105 transition duration-300 ease-in-out">
                        <i className="fas fa-store"></i> Retailer Login
                    </Link>
                </div>
                <div className="hero-content">
                    <h2>Connecting Farmers Directly to the Supply Chain</h2>
                    <p>Transparent, efficient, and fair agricultural supply chain management from farm to table.</p>
                    <Link to="/crop-registration" className="btn btn-primary btn-large">Get Started</Link>
                </div>
            </section>

            <section id="features" className="features">
                <div className="section-title">
                    <h2>Our Features</h2>
                    <p>Empowering farmers and streamlining the supply chain with cutting-edge technology</p>
                </div>
                <div className="features-grid">
                    {/* Feature Cards */}
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-tractor"></i></div>
                        <h3>Farm Management</h3>
                        <p>Manage your farm operations, track crops, and monitor growth cycles all in one place.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-truck"></i></div>
                        <h3>Logistics Tracking</h3>
                        <p>Real-time tracking of produce from farm to distribution centers with temperature monitoring.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-money-bill-wave"></i></div>
                        <h3>Fair Pricing</h3>
                        <p>Transparent pricing models that ensure farmers receive fair compensation for their produce.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-database"></i></div>
                        <h3>Inventory Management</h3>
                        <p>Efficiently manage inventory levels, reduce waste, and optimize supply chain operations.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-certificate"></i></div>
                        <h3>Quality Certification</h3>
                        <p>Ensure product quality with our certification and verification processes.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><i className="fas fa-chart-line"></i></div>
                        <h3>Analytics & Insights</h3>
                        <p>Gain valuable insights into market trends, demand patterns, and operational efficiency.</p>
                    </div>
                </div>
            </section>

             <section className="how-it-works">
                <div className="section-title">
                    <h2>How It Works</h2>
                    <p>Our simple process from farm to consumer</p>
                </div>
                <div className="steps">
                    <div className="step">
                        <div className="step-number">1</div>
                        <h3>Farm Registration</h3>
                        <p>Farmers register their operations and provide details about their produce.</p>
                    </div>
                    <div className="step">
                        <div className="step-number">2</div>
                        <h3>Listing & Matching</h3>
                        <p>Produce is listed and matched with buyers based on requirements.</p>
                    </div>
                    <div className="step">
                        <div className="step-number">3</div>
                        <h3>Logistics & Delivery</h3>
                        <p>We coordinate the pickup, transportation, and delivery.</p>
                    </div>
                    <div className="step">
                        <div className="step-number">4</div>
                        <h3>Payment & Feedback</h3>
                        <p>Secure payments are processed, and both parties provide feedback.</p>
                    </div>
                </div>
            </section>

            <section id="testimonials" className="testimonials">
                <div className="section-title">
                    <h2>What Our Users Say</h2>
                    <p>Hear from farmers and buyers using our platform</p>
                </div>
                <div className="testimonial-grid">
                    <div className="testimonial">
                        <p className="testimonial-content">"Krishi-Mitra has transformed how we sell our produce. Better prices and lasting relationships with buyers."</p>
                        <div className="testimonial-author">
                            <h4>Rajesh Kumar</h4>
                            <p>Organic Farmer, Punjab</p>
                        </div>
                    </div>
                    <div className="testimonial">
                        <p className="testimonial-content">"Direct access to fresh produce has elevated our menu and reduced costs. It's a game-changer."</p>
                        <div className="testimonial-author">
                            <h4>Priya Sharma</h4>
                            <p>Restaurant Owner, Delhi</p>
                        </div>
                    </div>
                    <div className="testimonial">
                        <p className="testimonial-content">"The supply chain transparency gives me confidence in the quality and origin of the products I purchase."</p>
                        <div className="testimonial-author">
                            <h4>Amit Patel</h4>
                            <p>Procurement Manager, Mumbai</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <h2>Join the Agricultural Revolution</h2>
                <p>Whether you're a farmer or a buyer, Krishi-Mitra is your partner in success.</p>
                <Link to="/signup" className="btn btn-primary btn-large">Sign Up Now</Link>
            </section>
            
            <Footer />
        </>
    );
};

export default HomePage;