import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import path from 'path';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const __dirname = path.resolve();
app.use(express.static(__dirname));

// Conexión a la base de datos MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'biblioteca'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err.message);
    return;
  }
  console.log('Conectado a la base de datos MySQL.');
});

// Ruta de login sin validaciones ni protección contra inyecciones SQL
app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;

  // Consulta vulnerable a inyecciones SQL
  const query = `SELECT * FROM usuarios WHERE usuario = '${usuario}' AND password = '${password}'`;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
    } else {
      res.json({ message: 'Login exitoso' });
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
