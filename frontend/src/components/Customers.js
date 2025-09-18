import React, { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

const Customers = ({ customers, fetchData }) => {
    const [customerData, setCustomerData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_BASE}/customers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(customerData),
            });

            if (response.ok) {
                setCustomerData({ name: '', email: '', phone: '' });
                fetchData();
            }
        } catch (error) {
            console.error('Error saving customer:', error);
        }
    };

    const handleChange = (e) => {
        setCustomerData({
            ...customerData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="module">
            <h2>Customer Management</h2>

            <div className="form-container">
                <h3>Add New Customer</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Customer Name</label>
                        <input
                            type="text"
                            name="name"
                            value={customerData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={customerData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={customerData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit">Add Customer</button>
                </form>
            </div>

            <h3>Customer List</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(customer => (
                            <tr key={customer.id}>
                                <td>{customer.name}</td>
                                <td>{customer.email}</td>
                                <td>{customer.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Customers;