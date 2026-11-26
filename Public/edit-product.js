
const API_URL = 'http://localhost:8080/api/products';

// Get Product ID From URL
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

const editProductForm = document.getElementById('editProductForm');

// GET PRODUCT DETAILS
fetch(`${API_URL}/${id}`)
    .then(response => response.json())
    .then(product => {

        document.getElementById('name').value = product.name;
        document.getElementById('category').value = product.category;
        document.getElementById('price').value = product.price;
        document.getElementById('quantity').value = product.quantity;
        document.getElementById('description').value = product.description || '';

        // Show Current Image
        if (product.image) {
            document.getElementById('currentImage').src = '/uploads/' + product.image;
        }

    });

// UPDATE PRODUCT
editProductForm.addEventListener('submit', function(e) {

    e.preventDefault();

    const imageFile = document.getElementById('image').files[0];

    const updateProduct = (imageData) => {

        const product = {
            name: document.getElementById('name').value,
            category: document.getElementById('category').value,
            price: document.getElementById('price').value,
            quantity: document.getElementById('quantity').value,
            description: document.getElementById('description').value,
            image: imageData
        };

        fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        })
        .then(response => response.json())
        .then(data => {

            alert(data.message);

            window.location.href = 'index.html';

        })
        .catch(error => console.log(error));

    };

    // If New Image Selected
    if (imageFile) {

        const reader = new FileReader();

        reader.onload = function() {
            updateProduct(reader.result);
        };

        reader.readAsDataURL(imageFile);

    } else {

        // Keep Old Image
        updateProduct(null);

    }

});
