import React, { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

const Inventory = ({ products, fetchData }) => {
    const [selectedProduct, setSelectedProduct] = useState('');
    const [inventoryAction, setInventoryAction] = useState('add');
    const [inventoryQuantity, setInventoryQuantity] = useState('');

    const handleInventoryUpdate = async (e) => {
        e.preventDefault();

        try {
            const product = products.find(p => p.id === parseInt(selectedProduct));
            if (!product) return;

            const quantityChange = inventoryAction === 'add'
                ? parseInt(inventoryQuantity)
                : -parseInt(inventoryQuantity);

            const updatedQuantity = Math.max(0, product.quantity + quantityChange);

            const updatedProduct = {
                name: product.name,
                description: product.description,
                category: product.category,
                price: parseFloat(product.price),
                quantity: updatedQuantity
            };

            const response = await fetch(`${API_BASE}/products/${selectedProduct}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedProduct),
            });

            if (response.ok) {
                setSelectedProduct('');
                setInventoryQuantity('');
                fetchData();

                if (inventoryAction === 'deduct') {
                    await fetch(`${API_BASE}/sales`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            productId: product.id,
                            productName: product.name,
                            quantity: parseInt(inventoryQuantity),
                            price: parseFloat(product.price),
                            total: parseFloat(product.price) * parseInt(inventoryQuantity),
                            date: new Date().toISOString()
                        }),
                    });
                }
            }
        } catch (error) {
            console.error('Error updating inventory:', error);
        }
    };

    return (
        <div className="module">
            <h2>Inventory Management</h2>

            <div className="form-container">
                <h3>Update Stock Level</h3>
                <form onSubmit={handleInventoryUpdate}>
                    <div className="form-group">
                        <label>Select Product</label>
                        <select
                            value={selectedProduct}
                            onChange={(e) => setSelectedProduct(e.target.value)}
                            required
                        >
                            <option value="">Select Product</option>
                            {products.map(product => (
                                <option key={product.id} value={product.id}>
                                    {product.name} (Current: {product.quantity})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Action</label>
                        <select
                            value={inventoryAction}
                            onChange={(e) => setInventoryAction(e.target.value)}
                            required
                        >
                            <option value="add">Add Stock</option>
                            <option value="deduct">Deduct Stock (Sale)</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="number"
                            min="1"
                            value={inventoryQuantity}
                            onChange={(e) => setInventoryQuantity(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit">Update Inventory</button>
                </form>
            </div>

            <h3>Current Inventory</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Current Stock</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => {
                            let status = 'In Stock';
                            if (product.quantity === 0) status = 'Out of Stock';
                            else if (product.quantity < 5) status = 'Low Stock';

                            return (
                                <tr key={product.id} className={product.quantity < 5 ? 'low-stock' : ''}>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.quantity}</td>
                                    <td>{status}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Inventory;