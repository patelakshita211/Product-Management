
const API_URL = 'http://localhost:8080/api/products';

const productForm = document.getElementById('productForm');

productForm.addEventListener('submit', function (e) {

    e.preventDefault();

    // Get Image
    const imageFile = document.getElementById('image').files[0];

    if (!imageFile) {
        alert("Please Select Product Image");
        return;
    }

    // Read Image
    const reader = new FileReader();

    reader.onload = function () {

        // Product Details
        const product = {
            name: document.getElementById('name').value,
            category: document.getElementById('category').value,
            price: document.getElementById('price').value,
            quantity: document.getElementById('quantity').value,
            description: document.getElementById('description').value,
            image: reader.result
        };

        // Send Product Data
        fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        })

        .then(async response => {

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Server Error: " + response.status);
            }

            return data;
        })

        .then(data => {

            alert(data.message);

            window.location.href = 'products.html';

        })

        .catch(error => {

            alert("Product Save Error: " + error.message);

            console.log(error);

        });

    };

    reader.onerror = function () {
        alert("Image Reading Failed");
    };

    reader.readAsDataURL(imageFile);

});
