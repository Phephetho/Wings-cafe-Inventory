const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file paths
const dataDir = path.join(__dirname, 'data');
const productsPath = path.join(dataDir, 'products.json');
const salesPath = path.join(dataDir, 'sales.json');
const customersPath = path.join(dataDir, 'customers.json');

// Helper function to read JSON files
const readJsonFile = async (filePath) => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Helper function to write JSON files
const writeJsonFile = async (filePath, data) => {
    try {
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        await fs.writeFile(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing file:', error);
        return false;
    }
};

// Initialize data files with sample data if they don't exist
const initializeData = async () => {
    const sampleProducts = [
        { id: 1, name: 'Cappuccino', description: 'Hot coffee drink', category: 'Beverage', price: 25.00, quantity: 15 },
        { id: 2, name: 'Chocolate Cake', description: 'Rich chocolate dessert', category: 'Dessert', price: 45.00, quantity: 8 },
        { id: 3, name: 'Chicken Sandwich', description: 'Grilled chicken with veggies', category: 'Food', price: 65.00, quantity: 3 }
    ];

    const sampleSales = [];
    const sampleCustomers = [];

    try {
        await fs.access(productsPath);
    } catch {
        await writeJsonFile(productsPath, sampleProducts);
    }

    try {
        await fs.access(salesPath);
    } catch {
        await writeJsonFile(salesPath, sampleSales);
    }

    try {
        await fs.access(customersPath);
    } catch {
        await writeJsonFile(customersPath, sampleCustomers);
    }
};

// Products API routes
app.get('/api/products', async (req, res) => {
    try {
        const products = await readJsonFile(productsPath);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read products data' });
    }
});

app.post('/api/products', async (req, res) => {
    try {
        const products = await readJsonFile(productsPath);
        const newProduct = {
            id: Date.now(),
            name: req.body.name,
            description: req.body.description,
            category: req.body.category,
            price: parseFloat(req.body.price),
            quantity: parseInt(req.body.quantity)
        };
        products.push(newProduct);
        const success = await writeJsonFile(productsPath, products);
        if (success) {
            res.status(201).json(newProduct);
        } else {
            res.status(500).json({ error: 'Failed to save product' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create product' });
    }
});

app.put('/api/products/:id', async (req, res) => {
    try {
        const products = await readJsonFile(productsPath);
        const id = parseInt(req.params.id);
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const updatedProduct = {
            id: id,
            name: req.body.name,
            description: req.body.description,
            category: req.body.category,
            price: parseFloat(req.body.price),
            quantity: parseInt(req.body.quantity)
        };

        products[index] = updatedProduct;
        const success = await writeJsonFile(productsPath, products);

        if (success) {
            res.json(updatedProduct);
        } else {
            res.status(500).json({ error: 'Failed to update product' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to update product' });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    try {
        const products = await readJsonFile(productsPath);
        const id = parseInt(req.params.id);
        const filteredProducts = products.filter(p => p.id !== id);

        const success = await writeJsonFile(productsPath, filteredProducts);

        if (success) {
            res.status(204).send();
        } else {
            res.status(500).json({ error: 'Failed to delete product' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

// Sales API routes
app.get('/api/sales', async (req, res) => {
    try {
        const sales = await readJsonFile(salesPath);
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read sales data' });
    }
});

app.post('/api/sales', async (req, res) => {
    try {
        const sales = await readJsonFile(salesPath);
        const newSale = {
            id: Date.now(),
            productId: parseInt(req.body.productId),
            productName: req.body.productName,
            quantity: parseInt(req.body.quantity),
            price: parseFloat(req.body.price),
            total: parseFloat(req.body.total),
            date: req.body.date
        };
        sales.push(newSale);
        const success = await writeJsonFile(salesPath, sales);
        if (success) {
            res.status(201).json(newSale);
        } else {
            res.status(500).json({ error: 'Failed to save sale' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create sale' });
    }
});

// Customers API routes
app.get('/api/customers', async (req, res) => {
    try {
        const customers = await readJsonFile(customersPath);
        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read customers data' });
    }
});

app.post('/api/customers', async (req, res) => {
    try {
        const customers = await readJsonFile(customersPath);
        const newCustomer = {
            id: Date.now(),
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone
        };
        customers.push(newCustomer);
        const success = await writeJsonFile(customersPath, customers);
        if (success) {
            res.status(201).json(newCustomer);
        } else {
            res.status(500).json({ error: 'Failed to save customer' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create customer' });
    }
});

// Start server
app.listen(PORT, async () => {
    await initializeData();
    console.log(`Server running on http://localhost:${PORT}`);
});