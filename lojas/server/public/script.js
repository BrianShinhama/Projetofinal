const API_URL = '/api/products';

// Buscar produtos da API e exibir na página
async function fetchProducts() {
    const response = await fetch(API_URL);
    const products = await response.json();

    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    products.forEach(product => {
        const li = document.createElement('li');
        li.textContent = `${product.name} - R$ ${product.price.toFixed(2)}`;
        productList.appendChild(li);
    });
}

// Carregar produtos ao abrir a página
if (window.location.pathname === '/products') {
    fetchProducts();
}