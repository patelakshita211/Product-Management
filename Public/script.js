
const API_URL = 'http://localhost:8080/api/products';

const productTable = document.getElementById('productTable');

// GET ALL PRODUCTS
function getProducts() {

    fetch(API_URL)
        .then(response => response.json())
        .then(products => {

            productTable.innerHTML = '';

            products.forEach(product => {

                const row = `
                    <tr>
                        <td>${product.id}</td>

                        <td>
                            <img src="${product.image ? '/uploads/' + product.image : ''}"
                                 width="70" height="70"
                                 style="object-fit:cover;">
                        </td>

                        <td>${product.name}</td>
                        <td>${product.category}</td>
                        <td>${product.price}</td>
                        <td>${product.quantity}</td>
                        <td>${product.description || ''}</td>

                        <td>
                            <button onclick="editProduct(${product.id})">
                                Edit
                            </button>

                            <button onclick="deleteProduct(${product.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;

                productTable.innerHTML += row;

            });

        })
        .catch(error => console.log(error));
}

// EDIT PRODUCT
function editProduct(id) {
    window.location.href = `edit-product.html?id=${id}`;
}

// DELETE PRODUCT
function deleteProduct(id) {
    window.location.href = `delete-product.html?id=${id}`;
}

// LOAD PRODUCTS
getProducts();
