// // Backend/config/db.js
// const mysql = require('mysql2/promise');
// require('dotenv').config({ path: __dirname + '/../.env' }); // Ensure .env is loaded

// let pool;

// const connectDB = async () => {
//   try {
//     pool = mysql.createPool({
//       host: process.env.DB_HOST,
//       port: process.env.DB_PORT,
//       user: process.env.DB_USER,
//       password: process.env.DB_PASSWORD,
//       database: process.env.DB_NAME,
//       waitForConnections: true,
//       connectionLimit: 10, // Max number of connections in the pool
//       queueLimit: 0, // Unlimited queue for connections
//       // debug: true // Uncomment for detailed debug logs from mysql2
//     });

//     // Test the connection by getting one connection from the pool
//     const connection = await pool.getConnection();
//     console.log('Successfully connected to MySQL database.');
//     connection.release(); // Release the connection back to the pool

//   } catch (error) {
//     console.error('Error connecting to MySQL database:', error.message);
//     process.exit(1); // Exit process with failure
//   }
// };

// // Function to get a connection from the pool
// const getDB = () => {
//   if (!pool) {
//     throw new Error('Database not connected. Call connectDB first.');
//   }
//   return pool;
// };

// module.exports = { connectDB, getDB };





const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'arogyasahayak_db',
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0,
  multipleStatements: true // Allow multiple queries for initialization
});

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

module.exports = { pool, testConnection };