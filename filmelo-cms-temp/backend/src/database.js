// 1. We import a tool called 'Pool' from the 'pg' (PostgreSQL) library we installed earlier.
// Think of a Pool as a manager that keeps the connection to the database open and handles traffic.
const { Pool } = require('pg');

// 2. We tell our app to read the secret .env file we just created so it can find the password.
require('dotenv').config();

// 3. We create a new connection to our Neon database.
const databaseConnection = new Pool({
  // We grab the URL from our hidden .env file
  connectionString: process.env.DATABASE_URL,
  
  // Neon requires a secure connection, so we turn SSL on
  ssl: { 
    rejectUnauthorized: false 
  }
});

// 4. We export this connection so that other files in our app can use it to save or read data.
module.exports = databaseConnection;
