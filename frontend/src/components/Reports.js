import React from 'react';

const Reports = ({ products, sales, customers }) => {
    const totalProducts = products.length;
    const lowStockCount = products.filter(p => p.quantity < 5).length;
    const outOfStockCount = products.filter(p => p.quantity === 0).length;
    const totalStockValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalCustomers = customers.length;

    // Get top selling products
    const productSales = {};
    sales.forEach(sale => {
        if (!productSales[sale.productId]) {
            productSales[sale.productId] = {
                name: sale.productName,
                quantity: 0,
                revenue: 0
            };
        }
        productSales[sale.productId].quantity += sale.quantity;
        productSales[sale.productId].revenue += sale.total;
    });

    const topSellingProducts = Object.values(productSales)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

    return (
        <div className="module">
            <h2>Reports</h2>

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total Products</h3>
                    <p>{totalProducts}</p>
                </div>
                <div className="card">
                    <h3>Low Stock Items</h3>
                    <p>{lowStockCount}</p>
                </div>
                <div className="card">
                    <h3>Out of Stock</h3>
                    <p>{outOfStockCount}</p>
                </div>
                <div className="card">
                    <h3>Total Stock Value</h3>
                    <p>M{totalStockValue.toFixed(2)}</p>
                </div>
                <div className="card">
                    <h3>Total Sales</h3>
                    <p>M{totalSales.toFixed(2)}</p>
                </div>
                <div className="card">
                    <h3>Total Customers</h3>
                    <p>{totalCustomers}</p>
                </div>
            </div>

            <h3>Top Selling Products</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Units Sold</th>
                            <th>Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topSellingProducts.map((product, index) => (
                            <tr key={index}>
                                <td>{product.name}</td>
                                <td>{product.quantity}</td>
                                <td>M{product.revenue.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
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

export default Reports;