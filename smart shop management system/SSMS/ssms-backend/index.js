const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(express.static(__dirname + '/SSMS/ssms-frontend/web/js'));


// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection failed:', err));

// API Routes
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// Frontend Routes (render pages with navbar)
app.get('/', (req, res) => res.render('dashboard'));  // default page
app.get('/dashboard', (req, res) => res.render('dashboard'));
app.get('/products', (req, res) => res.render('products'));
app.get('/inventory', (req, res) => res.render('inventory'));
app.get('/sales', (req, res) => res.render('sales'));
app.get('/customers', (req, res) => res.render('customers'));
app.get('/suppliers', (req, res) => res.render('suppliers'));
app.get('/reports', (req, res) => res.render('reports'));
app.get('/settings', (req, res) => res.render('settings'));
app.get('/team', (req, res) => res.render('team'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
