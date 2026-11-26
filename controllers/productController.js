const db = require('../config/db');

// CREATE PRODUCT
exports.createProduct = (req, res) => {

    const { name, category, price, quantity, description } = req.body;

    const sql = "INSERT INTO products (name, category, price, quantity, description) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, category, price, quantity, description], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(201).json({
            message: "Product Added Successfully",
            productId: result.insertId
        });
    });
};


// READ ALL PRODUCTS
exports.getAllProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(result);
    });
};


// UPDATE PRODUCT
exports.updateProduct = (req, res) => {

    const id = req.params.id;

    const { name, category, price, quantity, description } = req.body;

    const sql = "UPDATE products SET name=?, category=?, price=?, quantity=?, description=? WHERE id=?";

    db.query(sql, [name, category, price, quantity, description, id], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.json({ message: "Product Updated Successfully" });
    });
};


// DELETE PRODUCT
exports.deleteProduct = (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM products WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.json({ message: "Product Deleted Successfully" });
    });
};