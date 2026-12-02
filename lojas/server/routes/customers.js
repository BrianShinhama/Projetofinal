const express = require('express');
const router = express.Router();

// Dados fictícios de clientes
const customers = [
    { id: 1, name: 'João Silva', email: 'joao@email.com' },
    { id: 2, name: 'Maria Oliveira', email: 'maria@email.com' }
];

// Listar todos os clientes
router.get('/', (req, res) => {
    res.json(customers);
});

// Buscar cliente por ID
router.get('/:id', (req, res) => {
    const customer = customers.find(c => c.id === parseInt(req.params.id));
    if (!customer) return res.status(404).send('Cliente não encontrado.');
    res.json(customer);
});

// Adicionar um novo cliente
router.post('/', (req, res) => {
    const { name, email } = req.body;
    const newCustomer = { id: customers.length + 1, name, email };
    customers.push(newCustomer);
    res.status(201).json(newCustomer);
});

// Atualizar um cliente existente
router.put('/:id', (req, res) => {
    const customer = customers.find(c => c.id === parseInt(req.params.id));
    if (!customer) return res.status(404).send('Cliente não encontrado.');

    const { name, email } = req.body;
    customer.name = name || customer.name;
    customer.email = email || customer.email;

    res.json(customer);
});

// Excluir um cliente
router.delete('/:id', (req, res) => {
    const index = customers.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Cliente não encontrado.');

    customers.splice(index, 1);
    res.status(204).send();
});

module.exports = router;