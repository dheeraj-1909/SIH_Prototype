import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import CropRegistrationPage from './pages/CropRegistrationPage';
import CropHistoryPage from './pages/CropHistoryPage';
import AdminLoginPage from './pages/AdminLoginPage';
import RetailerLoginPage from './pages/RetailerLoginPage'; 


function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/crop-registration" element={<CropRegistrationPage />} />
          <Route path="/crop-history" element={<CropHistoryPage />} />
           <Route path="/admin-login" element={<AdminLoginPage />} /> {/* <<-- 2. YAHAN ROUTE ADD KAREIN */}
           <Route path="/retailer-login" element={<RetailerLoginPage />} /> {/* <<-- 2. YAHAN ROUTE ADD KAREIN */}
        </Routes>
      </main>
      {/* The Footer can be placed here if you want it on every page */}
    </Router>
  );
}

export default App;