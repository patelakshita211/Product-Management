
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

const productRoutes = require('./routes/productRoutes');

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Static Files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Product Routes
app.use('/api/products', productRoutes);

// Database Connection
require('./config/db');

// Home Route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Server Port
const PORT = process.env.PORT || 8080;

// Start Server and Open Browser
app.listen(PORT, async () => {

    console.log(`Server running on port ${PORT}`);

    console.log('MySQL Database Connected Successfully!');

    const open = (await import('open')).default;

    await open(`http://localhost:${PORT}`);

});
