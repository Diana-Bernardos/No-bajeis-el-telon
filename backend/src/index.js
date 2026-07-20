import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middewares
app.use(cors({
  origin: '*' // Permite conexiones desde el frontend en desarrollo
}));
app.use(express.json());

// Servir archivos estáticos si fuera necesario (ej. audios o imágenes locales en el futuro)
// app.use('/static', express.static(path.join(__dirname, '../public')));

// Rutas de la API
app.use('/api', apiRouter);

// Ruta de prueba base
app.get('/', (req, res) => {
  res.send('Servidor API de Teatro Musical corriendo correctamente. Accede a /api/shows para ver el catálogo.');
});

// Arrancar servidor
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(` Servidor API de Teatro Musical en línea`);
  console.log(` Puerto: ${PORT}`);
  console.log(` Entorno: Desarrollo`);
  console.log(` URL Base: http://localhost:${PORT}`);
  console.log(`===================================================`);
});
