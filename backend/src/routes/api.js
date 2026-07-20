import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// GET /api/shows - Obtener todos los espectáculos (filtrado opcional por categoría)
router.get('/shows', (req, res) => {
  const { category } = req.query;
  let query = 'SELECT * FROM shows';
  const params = [];

  if (category) {
    query += ' WHERE category = ?';
    params.push(category);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar espectáculos: ' + err.message });
    }
    
    const parsedShows = rows.map(show => ({
      ...show,
      cast: show.cast ? show.cast.split(',').map(name => name.trim()) : []
    }));
    
    res.json(parsedShows);
  });
});

// GET /api/shows/:id - Obtener el detalle de un espectáculo específico
router.get('/shows/:id', (req, res) => {
  const showId = req.params.id;
  
  db.get('SELECT * FROM shows WHERE id = ?', [showId], (err, show) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar la obra: ' + err.message });
    }
    if (!show) {
      return res.status(404).json({ error: 'Obra de teatro musical no encontrada' });
    }
    
    show.cast = show.cast ? show.cast.split(',').map(name => name.trim()) : [];
    res.json(show);
  });
});

// GET /api/shows/:id/tracks - Obtener las canciones de un espectáculo específico
router.get('/shows/:id/tracks', (req, res) => {
  const showId = req.params.id;

  db.all('SELECT * FROM tracks WHERE show_id = ?', [showId], (err, tracks) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar las canciones: ' + err.message });
    }
    res.json(tracks);
  });
});

// POST /api/contact - Enviar un mensaje de contacto
router.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Todos los campos (nombre, email y mensaje) son obligatorios' });
  }

  const query = `
    INSERT INTO messages (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `;

  db.run(query, [name, email, subject || 'Consulta de Teatro Musical', message], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al guardar el mensaje: ' + err.message });
    }
    res.status(201).json({
      success: true,
      message: '¡Mensaje recibido con éxito! Nos pondremos en contacto contigo pronto.',
      id: this.lastID
    });
  });
});

/* ==========================================================================
   ENDPOINTS PARA INSTAGRAM FEEDS
   ========================================================================== */

// GET /api/instagram - Obtener feeds de Instagram (opcional filtrado por sección)
router.get('/instagram', (req, res) => {
  const { section } = req.query;
  let query = 'SELECT * FROM instagram_posts';
  const params = [];

  if (section) {
    query += ' WHERE section = ?';
    params.push(section);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar feeds de Instagram: ' + err.message });
    }
    res.json(rows);
  });
});

// POST /api/instagram - Subir/Añadir un feed de Instagram
router.post('/instagram', (req, res) => {
  const { post_url, image_url, caption, section } = req.body;

  if (!post_url || !image_url) {
    return res.status(400).json({ error: 'La URL del post y la URL de la imagen de Instagram son obligatorias' });
  }

  const cleanSection = section || 'general';
  
  // Asignar el nombre de usuario de Instagram acorde a la sección
  let username = 'nobajeiseltelon';
  if (cleanSection === 'amae_company') {
    username = 'amae.company';
  } else if (cleanSection === 'amateur') {
    username = 'teatro.amateur.amae';
  }

  const randomLikes = Math.floor(Math.random() * 50) + 10; // Likes iniciales aleatorios

  const query = `
    INSERT INTO instagram_posts (username, post_url, image_url, caption, section, likes)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [username, post_url, image_url, caption || '', cleanSection, randomLikes], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al guardar el feed de Instagram: ' + err.message });
    }
    res.status(201).json({
      success: true,
      message: '¡Feed de Instagram añadido correctamente!',
      post: {
        id: this.lastID,
        username,
        post_url,
        image_url,
        caption,
        section: cleanSection,
        likes: randomLikes,
        created_at: new Date()
      }
    });
  });
});

export default router;
