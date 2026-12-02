const API_URL = 'http://localhost:3000/api/products';

// Listar produtos
async function fetchProducts() {
    const response = await fetch(API_URL);
    const products = await response.json();
    const tbody = document.getElementById('products');
    tbody.innerHTML = '';
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>R$ ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>${product.category || 'N/A'}</td>
            <td>
                <button onclick="deleteProduct(${product.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Adicionar produto
document.getElementById('product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const stock = document.getElementById('stock').value;
    const category = document.getElementById('category').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price, stock, category })
    });

    fetchProducts();
});

// Excluir produto
async function deleteProduct(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchProducts();
}

// Inicializar
fetchProducts();