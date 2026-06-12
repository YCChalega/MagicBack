require('dotenv').config(); // Carrega as variáveis de ambiente do .env
const express = require('express');
const cors = require('cors');
const cardRoutes = require('./cardRoutes');

const app = express();
const PORT = process.env.PORT || 3000; // Agora o PORT pode vir do .env ou usar o padrão 3000

// Middleware: Permite CORS para qualquer origem (ideal para desenvolvimento com Expo)
app.use(cors());

// Middleware: Parse de JSON no corpo das requisições
app.use(express.json());

// Definição de Rotas
app.use('/cards', cardRoutes);

// Rota de verificação de integridade (Health Check)
app.get('/', (req, res) => res.json({ message: 'MTG API is running' }));

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});