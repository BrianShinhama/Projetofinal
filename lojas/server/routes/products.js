const express = require('express');
const router = express.Router();
const db = require('../database/connection');

// Listar produtos
router.get('/', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
});

// Criar produto
router.post('/', async (req, res) => {
    const { name, price, stock, category } = req.body;
    await db.query('INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)', [name, price, stock, category]);
    res.status(201).send('Produto criado com sucesso!');
});

// Atualizar produto
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, price, stock, category } = req.body;
    await db.query('UPDATE products SET name = ?, price = ?, stock = ?, category = ? WHERE id = ?', [name, price, stock, category, id]);
    res.send('Produto atualizado com sucesso!');
});

// Excluir produto
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    res.send('Produto excluído com sucesso!');
});

module.exports = router;