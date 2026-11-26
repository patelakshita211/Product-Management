const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
require('./config/db');

// Home Route
app.get('/', (req, res) => {
    res.send('Product Management System Running Successfully!');
});

// Start Server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});