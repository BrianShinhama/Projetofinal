const mysql = require('mysql2/promise');
require('dotenv').config(); // Carrega as variáveis do arquivo .env

// Verifique se as variáveis do .env estão sendo carregadas corretamente
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
console.log('DB_NAME:', process.env.DB_NAME);

// Certifique-se de que todas as variáveis necessárias estão definidas
if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    throw new Error('As variáveis de ambiente do banco de dados não estão configuradas corretamente no arquivo .env.');
}

// Criação do pool de conexão com o banco de dados
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

module.exports = db;