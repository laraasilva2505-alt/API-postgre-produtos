require('dotenv').config();

const express = require('express');
const cors = require('cors'); 

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.static('public'));

app.use(express.json());

const produtoRoutes = require('./src/routes/produtoRoutes');
app.use('/produtos', produtoRoutes);


app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Produtos com PostgreSQL',
    versao: '3.0',
    ambiente: process.env.NODE_ENV || 'development',
    banco: 'PostgreSQL'
  });
});


app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
});