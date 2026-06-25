const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Universal GET & DELETE function
const generateRoutes = (app, tableName) => {
  app.get(`/api/${tableName}`, async (req, res) => {
    try {
      const result = await pool.query(`SELECT * FROM ${tableName} ORDER BY created_at DESC`);
      res.json(result.rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
  });
  app.delete(`/api/${tableName}/:id`, async (req, res) => {
    try {
      await pool.query(`DELETE FROM ${tableName} WHERE id=$1`, [req.params.id]);
      res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });
};

const tables = ['clients', 'sales_pipeline', 'accounting', 'schedule', 'tasks', 'professionals', 'attendance', 'daily_reports'];
tables.forEach(table => generateRoutes(app, table));

// ==========================================
// CUSTOM POST / PUT ROUTES
// ==========================================

// Clients
app.post('/api/clients', async (req, res) => {
  const { name, location, type, revenue, status, assigned_editor } = req.body;
  const result = await pool.query('INSERT INTO clients (name, location, type, revenue, status, assigned_editor) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', [name, location, type, revenue || '$0', status || 'Active', assigned_editor || 'Unassigned']);
  res.json(result.rows[0]);
});
app.put('/api/clients/:id', async (req, res) => {
  const { name, location, type, revenue, status, assigned_editor } = req.body;
  const result = await pool.query('UPDATE clients SET name=$1, location=$2, type=$3, revenue=$4, status=$5, assigned_editor=$6 WHERE id=$7 RETURNING *', [name, location, type, revenue, status, assigned_editor, req.params.id]);
  res.json(result.rows[0]);
});

// Sales
app.post('/api/sales_pipeline', async (req, res) => {
  const { client_name, value, stage, date, assigned_closer } = req.body;
  const result = await pool.query('INSERT INTO sales_pipeline (client_name, value, stage, date, assigned_closer) VALUES ($1, $2, $3, $4, $5) RETURNING *', [client_name, value || '$0', stage || 'Lead Generation', date, assigned_closer || 'Unassigned']);
  res.json(result.rows[0]);
});
app.put('/api/sales_pipeline/:id', async (req, res) => {
  const { client_name, value, stage, date, assigned_closer } = req.body;
  const result = await pool.query('UPDATE sales_pipeline SET client_name=$1, value=$2, stage=$3, date=$4, assigned_closer=$5 WHERE id=$6 RETURNING *', [client_name, value, stage, date, assigned_closer, req.params.id]);
  res.json(result.rows[0]);
});

// Accounting
app.post('/api/accounting', async (req, res) => {
  const { description, type, amount, date } = req.body;
  const result = await pool.query('INSERT INTO accounting (description, type, amount, date) VALUES ($1, $2, $3, $4) RETURNING *', [description, type || 'Income', amount || '0', date]);
  res.json(result.rows[0]);
});
app.put('/api/accounting/:id', async (req, res) => {
  const { description, type, amount, date } = req.body;
  const result = await pool.query('UPDATE accounting SET description=$1, type=$2, amount=$3, date=$4 WHERE id=$5 RETURNING *', [description, type, amount, date, req.params.id]);
  res.json(result.rows[0]);
});

// Schedule
app.post('/api/schedule', async (req, res) => {
  const { title, client_name, date, location, status, editor_access } = req.body;
  const result = await pool.query('INSERT INTO schedule (title, client_name, date, location, status, editor_access) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', [title, client_name, date, location, status || 'Upcoming', editor_access || false]);
  res.json(result.rows[0]);
});
app.put('/api/schedule/:id', async (req, res) => {
  const { title, client_name, date, location, status, editor_access } = req.body;
  const result = await pool.query('UPDATE schedule SET title=$1, client_name=$2, date=$3, location=$4, status=$5, editor_access=$6 WHERE id=$7 RETURNING *', [title, client_name, date, location, status, editor_access, req.params.id]);
  res.json(result.rows[0]);
});

// Tasks (Fixed Deadline Formatting)
app.post('/api/tasks', async (req, res) => {
  const { task_name, client_name, assigned_editor, deadline, status } = req.body;
  const result = await pool.query('INSERT INTO tasks (task_name, client_name, assigned_editor, deadline, status) VALUES ($1, $2, $3, $4, $5) RETURNING *', [task_name, client_name, assigned_editor, deadline || 'TBD', status || 'Pending']);
  res.json(result.rows[0]);
});
app.put('/api/tasks/:id', async (req, res) => {
  const { task_name, client_name, assigned_editor, deadline, status } = req.body;
  const result = await pool.query('UPDATE tasks SET task_name=$1, client_name=$2, assigned_editor=$3, deadline=$4, status=$5 WHERE id=$6 RETURNING *', [task_name, client_name, assigned_editor, deadline, status, req.params.id]);
  res.json(result.rows[0]);
});

// Professionals
app.post('/api/professionals', async (req, res) => {
  const { name, role, status } = req.body;
  const result = await pool.query('INSERT INTO professionals (name, role, status) VALUES ($1, $2, $3) RETURNING *', [name, role || 'Editor', status || 'Active']);
  res.json(result.rows[0]);
});

// Editor Actions (Attendance & Reports)
app.post('/api/attendance', async (req, res) => {
  const { editor_name, date, status, check_in_time } = req.body;
  const result = await pool.query('INSERT INTO attendance (editor_name, date, status, check_in_time) VALUES ($1, $2, $3, $4) RETURNING *', [editor_name, date, status, check_in_time]);
  res.json(result.rows[0]);
});

app.post('/api/daily_reports', async (req, res) => {
  const { editor_name, date, report_text } = req.body;
  const result = await pool.query('INSERT INTO daily_reports (editor_name, date, report_text) VALUES ($1, $2, $3) RETURNING *', [editor_name, date, report_text]);
  res.json(result.rows[0]);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`[Filmelo Backend] Full Relational Engine active on port ${PORT}`));
