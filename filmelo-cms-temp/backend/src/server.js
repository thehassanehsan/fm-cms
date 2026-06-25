require('dotenv').config();
const express = require('express');
const cors = require('cors');
const databaseConnection = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Add a new task
app.post('/api/tasks', async (req, res) => {
  const { title, description, status, revision_round, payment_status } = req.body;
  try {
    const queryText = `INSERT INTO tasks (title, description, status, revision_round, payment_status) VALUES ($1, $2, $3, $4, $5) RETURNING *`;
    const values = [title, description, status, revision_round, payment_status];
    const result = await databaseConnection.query(queryText, values);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fetch all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const result = await databaseConnection.query('SELECT * FROM tasks');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log("==========================================");
  console.log("FILMELO V2 API IS SUCCESSFULLY RUNNING!");
  console.log("==========================================");
});
