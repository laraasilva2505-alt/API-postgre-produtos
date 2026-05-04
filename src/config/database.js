
require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,    
  host: process.env.DB_HOST,    
  database: process.env.DB_NAME,     
  password: process.env.DB_PASSWORD,  
  port: parseInt(process.env.DB_PORT), 
});

pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', erro.message);
    console.error('💡 Verifique suas credenciais no arquivo .env');
  } else {
    console.log('✅ Conectado ao PostgreSQL!');
    console.log(`📊 Banco: ${process.env.DB_NAME}`);
    console.log(`🏠 Host: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
    release(); 
  }
});


const criarTabela = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS produtos (
      id         SERIAL PRIMARY KEY,
      nome       VARCHAR(255)   NOT NULL,
      preco      DECIMAL(10,2)  NOT NULL,
      estoque    INTEGER        NOT NULL,
      categoria  VARCHAR(100)   NOT NULL,
      criado_em  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  try {
    await pool.query(sql);
    console.log('✅ Tabela produtos verificada/criada');
  } catch (erro) {
    console.error('❌ Erro ao criar tabela:', erro.message);
  }
};

criarTabela();

module.exports = pool;
