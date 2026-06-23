const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: '34.172.113.167',
  user: 'admin',
  password: 'mypassword',
  database: 'notes_123230054'
});

db.connect(err => {
  if(err){
    console.log(err);
  }
  console.log("MySQL Connected");
});

db.query(`
CREATE TABLE IF NOT EXISTS notes(
id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(255),
content TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
`);

app.get('/', (req,res)=>{
  res.send('Backend Notes API is running 🚀');
});

app.get('/health',(req,res)=>{
  res.json({
    status:'ok',
    message:'Server healthy'
  });
});

app.get('/notes',(req,res)=>{
  db.query(
    'SELECT * FROM notes',
    (err,result)=>{
      res.json(result);
    }
  );
});

app.post('/notes',(req,res)=>{
  const {title,content}=req.body;

  db.query(
    'INSERT INTO notes(title,content) VALUES (?,?)',
    [title,content],
    ()=>{
      res.json({
        message:'Catatan berhasil ditambahkan'
      });
    }
  );
});

app.put('/notes/:id',(req,res)=>{
  const {title,content}=req.body;

  db.query(
    'UPDATE notes SET title=?,content=? WHERE id=?',
    [title,content,req.params.id],
    ()=>{
      res.json({
        message:'Catatan berhasil diupdate'
      });
    }
  );
});

app.delete('/notes/:id',(req,res)=>{
  db.query(
    'DELETE FROM notes WHERE id=?',
    [req.params.id],
    ()=>{
      res.json({
        message:'Catatan berhasil dihapus'
      });
    }
  );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,'0.0.0.0',()=>{
  console.log(`Server running ${PORT}`);
});