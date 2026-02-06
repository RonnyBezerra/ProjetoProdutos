import express from 'express'
import cors from 'cors'
import mysql from 'mysql2'

const app = express()
app.use(cors())
app.use(express.json())

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'benserverplex.ddns.net',
  user: process.env.DB_USER || 'alunos',
  password: process.env.DB_PASSWORD || 'senhaAlunos',
  database: process.env.DB_NAME || 'web_03tb',
  waitForConnections: true,
  connectionLimit: 10
})

app.post('/products', (req, res) => {
  const { name, price, category, description } = req.body
  const query = 'INSERT INTO products (name, price, category, description) VALUES (?, ?, ?, ?)'

  pool.query(query, [name, price, category, description], (err, result) => {
      if (err) return res.status(500).json({ error: err.message })
        
      res.json({ id: result.insertId, affectedRows: result.affectedRows })
    })
})

app.get('/products', (req, res) => {
  pool.query('SELECT * FROM products', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
