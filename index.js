const express = require('express');
const db = require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 3000;

// GET API (ambil semua data)
app.get('/mahasiswa', (req, res) => {
  const sql = 'SELECT * FROM mahasiswa';

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(result);
  });
});

// POST API (tambah data)
app.post('/mahasiswa', (req, res) => {
  const { nama, nim } = req.body;

  const sql = 'INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)';
  db.query(sql, [nama, nim], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({
      message: 'Data berhasil ditambahkan',
      data: { nama, nim }
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});