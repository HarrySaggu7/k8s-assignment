const express = require('express');
const { Pool } = require('pg');
const app = express();

// Database configuration from ENV variables
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost', 
  database: process.env.DB_NAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
  ssl: false,
  connectionTimeoutMillis: 5000, // Fail fast if can't connect
  idleTimeoutMillis: 30000
});

// Enhanced connection test
const testConnection = async () => {
  let client;
  try {
    client = await pool.connect();
    console.log('✅ Successfully connected to PostgreSQL');
    await client.query('SELECT 1'); // Test query
  } catch (err) {
    console.error('❌ DB Connection Failed:', err.stack);
    process.exit(1); // Crash the app if DB is unavailable
  } finally {
    if (client) client.release();
  }
};

testConnection(); // Run on startup

// Endpoints
app.get('/', (req, res) => res.send('API is working!'));

app.get('/data', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM sample_data');
    res.json(result.rows);
  } catch (err) {
    console.error('Database query failed:', err);
    res.status(500).json({ error: 'Database operation failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running with config:`, {
    dbHost: process.env.DB_HOST,
    dbUser: process.env.DB_USER,
    dbName: process.env.DB_NAME
  });
});