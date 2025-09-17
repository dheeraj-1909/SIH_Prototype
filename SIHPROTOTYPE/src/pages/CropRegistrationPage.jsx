import React, { useState } from 'react';
import './CropRegistrationPage.css';

const CropRegistrationPage = () => {
    const [popup, setPopup] = useState({ visible: false, message: '' });

    const generateUniqueId = () => 'CROP-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const pincode = form.pincode.value.trim();
        const mobile = form.mobile.value.trim();
        const pincodePattern = /^\d{6}$/;
        const mobilePattern = /^\d{10}$/;

        if (!pincodePattern.test(pincode)) {
            alert('Please enter a valid 6-digit pincode.');
            return;
        }
        if (!mobilePattern.test(mobile)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        const uniqueId = generateUniqueId();
        setPopup({
            visible: true,
            message: `Your crop registration is completed.<br/><br/><strong>Unique ID:</strong> ${uniqueId}`
        });
    };

    const closePopup = () => {
        setPopup({ visible: false, message: '' });
        document.getElementById('crop-form').reset();
    };

    return (
        <div className="reg-body">
            <div className="reg-container">
                <h2>Crop Registration</h2>
                <form id="crop-form" onSubmit={handleSubmit} noValidate>
                    <label htmlFor="crop-name">Crop Name <sup>*</sup></label>
                    <input type="text" id="crop-name" name="crop-name" required />
                    
                    <label htmlFor="quantity">Approximately Quantity (in kg) <sup>*</sup></label>
                    <input type="number" id="quantity" name="quantity" min="1" required />
                    
                    <label htmlFor="state">State <sup>*</sup></label>
                    <input type="text" id="state" name="state" required />
                    
                    <label htmlFor="district">District <sup>*</sup></label>
                    <input type="text" id="district" name="district" required />
                    
                    <label htmlFor="division">Division <sup>*</sup></label>
                    <input type="text" id="division" name="division" required />
                    
                    <label htmlFor="pincode">Pincode <sup>*</sup></label>
                    <input type="text" id="pincode" name="pincode" pattern="\d{6}" placeholder="6 digit pincode" required />
                    
                    <label htmlFor="mobile">Mobile No <sup>*</sup></label>
                    <input type="tel" id="mobile" name="mobile" pattern="\d{10}" placeholder="10 digit mobile" required />
                    
                    <button type="submit">Register</button>
                </form>
            </div>

            {popup.visible && (
                <div className="popup-overlay">
                    <div className="popup">
                        <p dangerouslySetInnerHTML={{ __html: popup.message }}></p>
                        <button onClick={closePopup}>OK</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CropRegistrationPage;