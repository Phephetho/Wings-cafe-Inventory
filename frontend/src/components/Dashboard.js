import React from 'react';
import DashboardChart from './DashboardChart';

const Dashboard = ({ products, sales, customers, compact = false }) => {
    const totalProducts = products.length;
    const lowStockCount = products.filter(p => p.quantity < 5).length;
    const outOfStockCount = products.filter(p => p.quantity === 0).length;
    const totalStockValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalCustomers = customers.length;

    if (compact) {
        return (
            <div className="dashboard-compact">
                <h3>Quick Stats</h3>
                <div className="compact-stats">
                    <div className="compact-stat">
                        <span className="stat-value">{totalProducts}</span>
                        <span className="stat-label">Products</span>
                    </div>
                    <div className="compact-stat">
                        <span className="stat-value">{lowStockCount}</span>
                        <span className="stat-label">Low Stock</span>
                    </div>
                    <div className="compact-stat">
                        <span className="stat-value">M{totalSales.toFixed(0)}</span>
                        <span className="stat-label">Sales</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="module">
            <h2>Dashboard Overview</h2>

            <div className="dashboard-cards">
                <div className="card">
                    <div className="card-icon">📦</div>
                    <h3>Total Products</h3>
                    <p>{totalProducts}</p>
                </div>
                <div className="card">
                    <div className="card-icon">⚠️</div>
                    <h3>Low Stock Items</h3>
                    <p>{lowStockCount}</p>
                </div>
                <div className="card">
                    <div className="card-icon">❌</div>
                    <h3>Out of Stock</h3>
                    <p>{outOfStockCount}</p>
                </div>
                <div className="card">
                    <div className="card-icon">📊</div>
                    <h3>Total Stock Value</h3>
                    <p>M{totalStockValue.toFixed(2)}</p>
                </div>
                <div className="card">
                    <div className="card-icon">💰</div>
                    <h3>Total Sales</h3>
                    <p>M{totalSales.toFixed(2)}</p>
                </div>
                <div className="card">
                    <div className="card-icon">👥</div>
                    <h3>Total Customers</h3>
                    <p>{totalCustomers}</p>
                </div>
            </div>

            <div className="dashboard-charts">
                <div className="chart-container">
                    <h3>Stock Levels</h3>
                    <DashboardChart products={products} />
                </div>

                <div className="alerts-container">
                    <h3>Low Stock Alerts</h3>
                    <div className="alerts">
                        {products.filter(p => p.quantity < 5).length > 0 ? (
                            products.filter(p => p.quantity < 5).map(product => (
                                <div key={product.id} className="alert">
                                    <span className="alert-icon">⚠️</span>
                                    <div className="alert-content">
                                        <div className="alert-title">{product.name}</div>
                                        <div className="alert-desc">Only {product.quantity} remaining</div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="no-alerts">No stock alerts at this time. 🎉</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;