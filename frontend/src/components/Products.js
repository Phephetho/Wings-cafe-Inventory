import React, { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

const Products = ({ products, fetchData }) => {
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        quantity: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingProduct
                ? `${API_BASE}/products/${editingProduct.id}`
                : `${API_BASE}/products`;

            const method = editingProduct ? 'PUT' : 'POST';

            const productData = {
                name: formData.name,
                description: formData.description,
                category: formData.category,
                price: parseFloat(formData.price),
                quantity: parseInt(formData.quantity)
            };

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            });

            if (response.ok) {
                setFormData({ name: '', description: '', category: '', price: '', quantity: '' });
                setEditingProduct(null);
                fetchData();
            }
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                const response = await fetch(`${API_BASE}/products/${id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    fetchData();
                }
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price.toString(),
            quantity: product.quantity.toString()
        });
    };

    const handleCancelEdit = () => {
        setEditingProduct(null);
        setFormData({ name: '', description: '', category: '', price: '', quantity: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="module">
            <h2>Product Management</h2>

            <div className="form-container">
                <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="Food">Food</option>
                            <option value="Beverage">Beverage</option>
                            <option value="Snack">Snack</option>
                            <option value="Dessert">Dessert</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Price (M)</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Initial Quantity</label>
                        <input
                            type="number"
                            min="0"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-buttons">
                        <button type="submit">{editingProduct ? 'Update Product' : 'Add Product'}</button>
                        {editingProduct && (
                            <button type="button" onClick={handleCancelEdit}>Cancel</button>
                        )}
                    </div>
                </form>
            </div>

            <h3>Product List</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} className={product.quantity < 5 ? 'low-stock' : ''}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>M{typeof product.price === 'number' ? product.price.toFixed(2) : '0.00'}</td>
                                <td>{product.quantity}</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;