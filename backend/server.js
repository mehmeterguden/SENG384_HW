const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

const isEmailValid = (e) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
};

app.get('/api/people', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM people');
    res.json(result.rows);
  } catch (err) {
    res.status(500).send();
  }
});

app.post('/api/people', async (req, res) => {
  const { full_name, email } = req.body;
  if (!full_name || !email || !isEmailValid(email)) {
    return res.status(400).send();
  }
  const check = await pool.query('SELECT * FROM people WHERE email = $1', [email]);
  if (check.rows.length > 0) return res.status(409).send();
  const result = await pool.query('INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING *', [full_name, email]);
  res.status(201).json(result.rows[0]);
});

app.put('/api/people/:id', async (req, res) => {
  const { id } = req.params;
  const { full_name, email } = req.body;
  if (!full_name || !email || !isEmailValid(email)) {
    return res.status(400).send();
  }
  await pool.query('UPDATE people SET full_name = $1, email = $2 WHERE id = $3', [full_name, email, id]);
  res.send();
});

app.delete('/api/people/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM people WHERE id = $1', [id]);
  res.send();
});

app.listen(5000);
