
const API_URL = 'http://localhost:8080/api/products';

// Get Product ID From URL
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

const productDetails = document.getElementById('productDetails');
const confirmDelete = document.getElementById('confirmDelete');

// GET PRODUCT DETAILS
fetch(`${API_URL}/${id}`)
    .then(response => response.json())
    .then(product => {

        productDetails.innerHTML = `
            <img src="${product.image ? '/uploads/' + product.image : ''}"
                 width="120" height="120"
                 style="object-fit:cover;">

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: ${product.price}</p>

            <p>Quantity: ${product.quantity}</p>
        `;

    });

// DELETE PRODUCT
confirmDelete.addEventListener('click', function() {

    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {

        alert(data.message);

        // Go To Product List Page
        window.location.href = 'index.html';

    })
    .catch(error => console.log(error));

});
