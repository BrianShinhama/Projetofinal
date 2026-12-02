# Loja GEEK - Gestão de Produtos

## Objetivo
Aplicação web para gerenciar produtos, clientes e pedidos de uma loja GEEK, especializada na venda de mangás, action figures, camisetas e outros itens relacionados ao universo de animes e cultura geek.

## Funcionalidades
- Cadastro, listagem, edição e exclusão de produtos geek (mangás, action figures, camisetas, etc.).
- Persistência de dados em banco de dados MySQL.
- Busca e filtro de produtos por categoria (ex.: "Mangás", "Action Figures", "Camisetas").
- Gerenciamento de clientes e pedidos.

## Tecnologias
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Banco de Dados: MySQL

## Pré-requisitos
- Node.js
- MySQL

## Instalação
1. Clone o repositório.
2. Configure o banco de dados usando o arquivo `database.sql`.
3. Instale as dependências do servidor:
   ```bash
   cd server
   npm install
   ```
4. Inicie o servidor:
   ```bash
   node app.js
   ```
5. Abra o arquivo `index.html` no navegador.

## Credenciais de Demonstração
- Não aplicável (dados fictícios são gerados no banco).

## Limitações Conhecidas
- O sistema não possui integração com métodos de pagamento reais.
- Dados de demonstração são limitados a produtos fictícios.

## Exemplos de Produtos
- Mangás: "Naruto Vol. 1", "One Piece Vol. 10", "Attack on Titan Vol. 5".
- Action Figures: "Goku Super Saiyan", "Luffy Gear 4", "Deku Full Cowl".
- Camisetas: "Camiseta Naruto", "Camiseta One Piece", "Camiseta My Hero Academia".
- Outros: "Caneca Geek", "Poster de Anime", "Chaveiro Otaku".
