import React from 'react';

const DashboardChart = ({ products }) => {
    // Prepare data for chart - get top 10 products by quantity
    const chartData = products
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 10);

    const maxQuantity = Math.max(...chartData.map(item => item.quantity), 1);

    return (
        <div className="bar-chart">
            {chartData.map(product => {
                const barWidth = (product.quantity / maxQuantity) * 100;
                const isLowStock = product.quantity < 5;

                return (
                    <div key={product.id} className="chart-row">
                        <div className="chart-label">{product.name}</div>
                        <div className="chart-bar-container">
                            <div
                                className={`chart-bar ${isLowStock ? 'low-stock' : ''}`}
                                style={{ width: `${barWidth}%` }}
                            >
                                <span className="chart-value">{product.quantity}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DashboardChart;