import React from 'react';

const Navigation = ({ activeModule, setActiveModule, sidebarOpen }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'products', label: 'Products', icon: '📦' },
        { id: 'inventory', label: 'Inventory', icon: '📋' },
        { id: 'sales', label: 'Sales', icon: '💰' },
        { id: 'customers', label: 'Customers', icon: '👥' },
        { id: 'reports', label: 'Reports', icon: '📈' }
    ];

    return (
        <nav className="sidebar-nav">
            <h3 className="nav-title">Navigation Menu</h3>
            <ul className="nav-list">
                {navItems.map(item => (
                    <li key={item.id}>
                        <button
                            className={activeModule === item.id ? 'nav-item active' : 'nav-item'}
                            onClick={() => setActiveModule(item.id)}
                            title={sidebarOpen ? item.label : ''}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {sidebarOpen && <span className="nav-label">{item.label}</span>}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;