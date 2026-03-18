const mysql = require('mysql2/promise');

// ============================================
// CRIAR POOL DE CONEXÕES
// ============================================

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'senai',
  database: process.env.DB_NAME || 'sistema_autenticacao',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ============================================
// TESTAR CONEXÃO
// ============================================

pool.getConnection()
  .then(connection => {
    console.log('✅ Conectado ao MySQL com sucesso!');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Erro ao conectar ao MySQL:', err.message);
  });

// ============================================
// EXPORTAR POOL
// ============================================

module.exports = pool;