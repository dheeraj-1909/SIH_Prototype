import React, { useState, useMemo } from 'react';
import './CropHistoryPage.css';

// Sample data for demonstration
const transactionData = [
    { date: "2023-09-15", cropName: "Wheat", quality: "Grade A", quantity: "500 kg", price: "$1.20", retailer: "Green Fields Co.", completed: true },
    { date: "2023-09-12", cropName: "Corn", quality: "Grade B", quantity: "800 kg", price: "$0.90", retailer: "AgriPro Supplies", completed: true },
    { date: "2023-09-10", cropName: "Rice", quality: "Premium", quantity: "1000 kg", price: "$1.50", retailer: "Golden Harvest", completed: false },
    { date: "2023-09-05", cropName: "Soybeans", quality: "Grade A", quantity: "700 kg", price: "$1.10", retailer: "Farmers United", completed: true },
    { date: "2023-09-01", cropName: "Barley", quality: "Standard", quantity: "600 kg", price: "$0.85", retailer: "Crop Masters", completed: false },
];

const CropHistoryPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredData = useMemo(() => {
        return transactionData.filter(item => {
            const matchesSearch = item.cropName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                  item.retailer.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === 'all' || 
                                  (statusFilter === 'completed' && item.completed) || 
                                  (statusFilter === 'pending' && !item.completed);
            
            return matchesSearch && matchesStatus;
        });
    }, [searchTerm, statusFilter]);

    return (
        <div className="history-body">
            <div className="history-container">
                <header>
                    <h1>Crop Transaction History</h1>
                </header>
                <div className="filter-section">
                    <input 
                        type="text" 
                        id="searchInput" 
                        placeholder="Search crop or retailer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select 
                        id="statusFilter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Transactions</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Crop Name</th>
                                <th>Quality</th>
                                <th>Quantity</th>
                                <th>Price (per unit)</th>
                                <th>Retailer</th>
                                <th>Transaction Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.date}</td>
                                    <td>{item.cropName}</td>
                                    <td>{item.quality}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.price}</td>
                                    <td>{item.retailer}</td>
                                    <td className={item.completed ? 'completed' : 'pending'}>
                                        <span className={`status-badge ${item.completed ? 'completed-badge' : 'pending-badge'}`}>
                                            {item.completed ? 'Completed' : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CropHistoryPage;