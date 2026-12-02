const express = require('express');
const router = express.Router();

// Exemplo de rota para listar pedidos
router.get('/', (req, res) => {
    res.json({ message: 'Lista de pedidos' });
});

module.exports = router;