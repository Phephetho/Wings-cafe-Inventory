import React, { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

const Sales = ({ sales, products, fetchData }) => {
    const [saleData, setSaleData] = useState({
        productId: '',
        quantity: ''
    });

    const handleSaleSubmit = async (e) => {
        e.preventDefault();

        try {
            const product = products.find(p => p.id === parseInt(saleData.productId));
            if (!product) return;

            if (product.quantity < parseInt(saleData.quantity)) {
                alert('Not enough stock available!');
                return;
            }

            // Update product quantity
            const updatedQuantity = product.quantity - parseInt(saleData.quantity);

            const productResponse = await fetch(`${API_BASE}/products/${saleData.productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...product,
                    quantity: updatedQuantity
                }),
            });

            if (productResponse.ok) {
                // Record the sale
                const saleResponse = await fetch(`${API_BASE}/sales`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        productId: product.id,
                        productName: product.name,
                        quantity: parseInt(saleData.quantity),
                        price: product.price,
                        total: product.price * parseInt(saleData.quantity),
                        date: new Date().toISOString()
                    }),
                });

                if (saleResponse.ok) {
                    setSaleData({ productId: '', quantity: '' });
                    fetchData();
                }
            }
        } catch (error) {
            console.error('Error recording sale:', error);
        }
    };

    const handleChange = (e) => {
        setSaleData({
            ...saleData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="module">
            <h2>Sales Management</h2>

            <div className="form-container">
                <h3>Record New Sale</h3>
                <form onSubmit={handleSaleSubmit}>
                    <div className="form-group">
                        <label>Select Product</label>
                        <select
                            name="productId"
                            value={saleData.productId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Product</option>
                            {products.map(product => (
                                <option key={product.id} value={product.id}>
                                    {product.name} (Stock: {product.quantity})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="number"
                            min="1"
                            name="quantity"
                            value={saleData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit">Record Sale</button>
                </form>
            </div>

            <h3>Sales History</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.map(sale => (
                            <tr key={sale.id}>
                                <td>{new Date(sale.date).toLocaleDateString()}</td>
                                <td>{sale.productName}</td>
                                <td>{sale.quantity}</td>
                                <td>M{sale.price.toFixed(2)}</td>
                                <td>M{sale.total.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Sales;