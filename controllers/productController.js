const db = require('../config/db');

const fs = require('fs');
const path = require('path');

// SAVE PRODUCT IMAGE
function saveImage(imageData) {
    if (!imageData) {
        return null;
    }

    const matches = imageData.match(/^data:image\/(\w+);base64,(.+)$/);

    if (!matches) {
        return null;
    }

    const extension = matches[1];
    const imageBuffer = Buffer.from(matches[2], 'base64');

    const imageName = Date.now() + '.' + extension;

    const imagePath = path.join(__dirname, '../uploads', imageName);

    fs.writeFileSync(imagePath, imageBuffer);

    return imageName;
}

// CREATE PRODUCT
exports.createProduct = (req, res) => {

    const { name, category, price, quantity, description, image } = req.body;

    const imageName = saveImage(image);

    const sql = "INSERT INTO products (name, category, price, quantity, description, image) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(sql, [name, category, price, quantity, description, imageName], (err, result) => {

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


// GET PRODUCT BY ID
exports.getProductById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.json(result[0]);
    });
};


// UPDATE PRODUCT
exports.updateProduct = (req, res) => {

    const id = req.params.id;

    const { name, category, price, quantity, description, image } = req.body;

    // Get Old Product Image
    const selectSql = "SELECT image FROM products WHERE id=?";

    db.query(selectSql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        let imageName = result[0].image;

        // If New Image Selected
        if (image) {
            const newImage = saveImage(image);

            if (newImage) {
                // Delete Old Image
                if (imageName) {
                    const oldImagePath = path.join(__dirname, '../uploads', imageName);

                    if (fs.existsSync(oldImagePath)) {
                        fs.unlinkSync(oldImagePath);
                    }
                }

                imageName = newImage;
            }
        }

        const sql = "UPDATE products SET name=?, category=?, price=?, quantity=?, description=?, image=? WHERE id=?";

        db.query(sql, [name, category, price, quantity, description, imageName, id], (err, result) => {

            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.json({ message: "Product Updated Successfully" });

        });

    });
};

// DELETE PRODUCT
exports.deleteProduct = (req, res) => {

    const id = req.params.id;

    // Get Product Image
    const selectSql = "SELECT image FROM products WHERE id=?";

    db.query(selectSql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        const imageName = result[0].image;

        // Delete Product From Database
        const sql = "DELETE FROM products WHERE id=?";

        db.query(sql, [id], (err, result) => {

            if (err) {
                return res.status(500).json({ message: err.message });
            }

            // Delete Product Image
            if (imageName) {

                const imagePath = path.join(__dirname, '../uploads', imageName);

                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }
            }

            res.json({ message: "Product Deleted Successfully" });

        });

    });
};