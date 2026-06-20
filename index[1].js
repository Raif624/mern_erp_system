const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

// In-Memory Database (Bypasses MongoDB for Presentation)
let data = {
  users: [
    { id: 1, name: 'Krishna Das', email: 'krishna@company.com', role: 'Admin' },
    {
      id: 2,
      name: 'Usham Roshan Singha',
      email: 'usham@company.com',
      role: 'Sales',
    },
    {
      id: 3,
      name: 'Arib Jabed Choudhury',
      email: 'arib@company.com',
      role: 'Inventory',
    },
  ],
  products: [
    {
      id: 101,
      title: 'Industrial Steel Pipe',
      SKU: 'SP-001',
      price: 1200,
      stock: 45,
      reorderLevel: 10,
    },
    {
      id: 102,
      title: 'Hydraulic Valve Pack',
      SKU: 'HV-092',
      price: 3400,
      stock: 8,
      reorderLevel: 15,
    },
    {
      id: 103,
      title: 'Copper Wiring Roll',
      SKU: 'CW-771',
      price: 850,
      stock: 120,
      reorderLevel: 20,
    },
  ],
  customers: [
    {
      id: 201,
      name: 'Apex Tech Corp',
      contact: '9876543210',
      address: 'Silchar, Assam',
    },
  ],
  salesOrders: [
    {
      id: 501,
      customer: 'Apex Tech Corp',
      products: 'Industrial Steel Pipe (x5)',
      totalPrice: 6000,
      status: 'Dispatched',
    },
  ],
};

// Core REST API Endpoints
app.get('/api/products', (req, res) => res.json(data.products));
app.get('/api/customers', (req, res) => res.json(data.customers));
app.get('/api/sales-orders', (req, res) => res.json(data.salesOrders));

// Root Landing Route
app.get('/', (req, res) => {
  res.send(
    '<h1>🚀 Enterprise ERP System Backend Online</h1><p>MERN Stack core API nodes are fully operational for presentation.</p>'
  );
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
