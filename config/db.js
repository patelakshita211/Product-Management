const mysql = require('mysql2');
require('dotenv').config();

// Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log('Database Connection Failed:', err);
    } else {
        console.log('MySQL Database Connected Successfully!');
    }
});

module.exports = db;