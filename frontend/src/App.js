import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import Customers from './components/Customers';
import Reports from './components/Reports';
import './styles.css';

const API_BASE = 'http://localhost:5000/api';

const App = () => {
    const [activeModule, setActiveModule] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [sales, setSales] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Fetch data from backend
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [productsRes, salesRes, customersRes] = await Promise.all([
                fetch(`${API_BASE}/products`),
                fetch(`${API_BASE}/sales`),
                fetch(`${API_BASE}/customers`)
            ]);

            const productsData = await productsRes.json();
            const salesData = await salesRes.json();
            const customersData = await customersRes.json();

            setProducts(productsData);
            setSales(salesData);
            setCustomers(customersData);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const renderActiveModule = () => {
        switch (activeModule) {
            case 'dashboard': return <Dashboard products={products} sales={sales} customers={customers} />;
            case 'products': return <Products products={products} fetchData={fetchData} />;
            case 'inventory': return <Inventory products={products} fetchData={fetchData} />;
            case 'sales': return <Sales sales={sales} products={products} fetchData={fetchData} />;
            case 'customers': return <Customers customers={customers} fetchData={fetchData} />;
            case 'reports': return <Reports products={products} sales={sales} customers={customers} />;
            default: return <Dashboard products={products} sales={sales} customers={customers} />;
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <button
                    className="menu-toggle"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    {sidebarOpen ? '◀' : '▶'}
                </button>
                <h1>Wings Cafe Stock Inventory System</h1>
                <p>Efficiently manage your product inventory</p>
            </header>

            <div className="app-body">
                <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                    <Navigation
                        activeModule={activeModule}
                        setActiveModule={setActiveModule}
                        sidebarOpen={sidebarOpen}
                    />
                    <Dashboard
                        products={products}
                        sales={sales}
                        customers={customers}
                        compact={true}
                    />
                </div>

                <div className="main-content">
                    {renderActiveModule()}
                </div>
            </div>

            <footer className="app-footer">
                <p>Wings Cafe Stock Inventory System &copy; 2023 | Developed for Educational Purposes</p>
            </footer>
        </div>
    );
};

export default App;