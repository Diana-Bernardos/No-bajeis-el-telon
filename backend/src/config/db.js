import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Asegurarse de que la carpeta 'data' exista
const dbDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con SQLite:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite en:', dbPath);
    initDb();
  }
});

function initDb() {
  db.serialize(() => {
    // Resetear base de datos para desarrollo para incluir los nuevos shows y tablas
    console.log('Reiniciando tablas para actualización de contenidos...');
    db.run("DROP TABLE IF EXISTS tracks");
    db.run("DROP TABLE IF EXISTS shows");
    db.run("DROP TABLE IF EXISTS instagram_posts");

    // 1. Tabla de Espectáculos (Shows)
    db.run(`
      CREATE TABLE IF NOT EXISTS shows (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        subtitle TEXT,
        description TEXT,
        category TEXT, -- 'active', 'archive', 'production', 'amateur', 'amae_company'
        image_url TEXT,
        video_url TEXT,
        release_year INTEGER,
        duration TEXT,
        director TEXT,
        cast TEXT
      )
    `);

    // 2. Tabla de Canciones (Tracks)
    db.run(`
      CREATE TABLE IF NOT EXISTS tracks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        show_id INTEGER,
        title TEXT NOT NULL,
        audio_url TEXT NOT NULL,
        duration TEXT,
        FOREIGN KEY (show_id) REFERENCES shows (id) ON DELETE CASCADE
      )
    `);

    // 3. Tabla de Mensajes de Contacto
    db.run(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 4. Tabla de Feeds de Instagram (Instagram Posts)
    db.run(`
      CREATE TABLE IF NOT EXISTS instagram_posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT DEFAULT 'amae.company',
        post_url TEXT NOT NULL,
        image_url TEXT NOT NULL,
        caption TEXT,
        section TEXT DEFAULT 'general', -- 'general', 'amateur', 'amae_company'
        likes INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Semillar datos tras reset
    seedData();
    seedInstagramPosts();
  });
}

function seedData() {
  console.log('Sembrando datos iniciales de espectáculos...');

  const shows = [
    {
      title: "El Fantasma de la Ópera",
      subtitle: "El clásico inmortal de Andrew Lloyd Webber",
      description: "Bajo la majestuosidad de la Ópera de París, un genio musical desfigurado conocido como el Fantasma acecha en las sombras. Se enamora perdidamente de Christine Daaé, una joven y talentosa soprano, y utiliza métodos oscuros para convertirla en la nueva estrella, desatando una historia de pasión, misterio y tragedia.",
      category: "archive",
      image_url: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/8fKKiaSLLEY",
      release_year: 1986,
      duration: "2h 30min",
      director: "Harold Prince",
      cast: "Gerónimo Rauch, Talía del Val, Víctor Díaz"
    },
    {
      title: "Los Miserables",
      subtitle: "La obra maestra de la redención y la lucha",
      description: "Basado en la novela de Víctor Hugo, este legendario musical relata una historia de amor, coraje y redención en la Francia del siglo XIX. Jean Valjean, un exconvicto perseguido sin tregua por el implacable inspector Javert, busca rehacer su vida cuidando a la pequeña Cosette en medio de una inminente revolución estudiantil.",
      category: "active",
      image_url: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/yk3-X40DCHg",
      release_year: 1985,
      duration: "2h 50min",
      director: "Trevor Nunn",
      cast: "Daniel Diges, Ignasi Vidal, Elena Medina"
    },
    {
      title: "Hamilton",
      subtitle: "La revolución de Broadway en clave Hip-Hop",
      description: "La historia de Alexander Hamilton, uno de los padres fundadores de los Estados Unidos, es contada a través de una innovadora fusión de hip-hop, jazz, R&B y música de teatro musical tradicional. Un show dinámico que reescribe la historia de la fundación americana interpretada por un elenco diverso para el público actual.",
      category: "active",
      image_url: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/DSCKfXpAGKc",
      release_year: 2015,
      duration: "2h 45min",
      director: "Thomas Kail",
      cast: "Lin-Manuel Miranda, Leslie Odom Jr., Phillipa Soo"
    },
    {
      title: "Jesucristo Superstar",
      subtitle: "La mítica ópera rock que marcó una era",
      description: "Presentada enteramente a través de la música, esta icónica ópera rock de Andrew Lloyd Webber y Tim Rice examina los últimos siete días de la vida de Jesucristo desde la perspectiva crítica y atormentada de su discípulo Judas Iscariote. Una mirada humana y apasionada sobre la fe, la fama y la traición.",
      category: "production",
      image_url: "https://images.unsplash.com/photo-1503095391755-141d056e3db2?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/7V2_uWJb27c",
      release_year: 1970,
      duration: "2h 10min",
      director: "Laura Pérez",
      cast: "Leo Jiménez, Ramón Balanzá, Gisela"
    },
    {
      title: "Despertar de Primavera (Amae Co.)",
      subtitle: "Producción Original de Amae Company",
      description: "Una electrizante ópera rock sobre el autodescubrimiento y la rebeldía juvenil en una sociedad represiva. Esta puesta en escena de Amae Company fusiona el drama original con una propuesta escenográfica minimalista y una potencia coral excepcional, convirtiéndose en el sello indiscutible de nuestra compañía.",
      category: "amae_company",
      image_url: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/q09Lh_QjT2c",
      release_year: 2024,
      duration: "2h 15min",
      director: "Dirección Artística Amae Company",
      cast: "Elenco Oficial Amae Company"
    },
    {
      title: "Sueño de una Noche de Verano",
      subtitle: "El musical del taller municipal de teatro amateur",
      description: "El clásico de Shakespeare adaptado al teatro musical por los jóvenes talentos de nuestro taller de teatro amateur. Una comedia mágica de enredos amorosos y duendes del bosque, interpretada con una frescura, energía e ilusión contagiosas que cautivan a toda la audiencia.",
      category: "amateur",
      image_url: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1200&q=80",
      video_url: "https://www.youtube.com/embed/KshF06Boc_0",
      release_year: 2025,
      duration: "1h 45min",
      director: "Carlos Santamaría",
      cast: "Alumnos del Taller Juvenil Amateur"
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO shows (title, subtitle, description, category, image_url, video_url, release_year, duration, director, cast)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  shows.forEach((show) => {
    stmt.run(
      show.title,
      show.subtitle,
      show.description,
      show.category,
      show.image_url,
      show.video_url,
      show.release_year,
      show.duration,
      show.director,
      show.cast,
      function(err) {
        if (err) {
          console.error('Error al insertar show:', err);
          return;
        }
        
        const showId = this.lastID;
        seedTracksForShow(showId, show.title);
      }
    );
  });
  stmt.finalize();
}

function seedTracksForShow(showId, showTitle) {
  const trackTemplates = {
    "El Fantasma de la Ópera": [
      { title: "Obertura Sinfónica", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "2:51" },
      { title: "El Fantasma de la Ópera (Dúo)", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:32" },
      { title: "La Música de la Noche", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "5:12" }
    ],
    "Los Miserables": [
      { title: "Prólogo: Un Día Más", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:45" },
      { title: "Soñé un Sueño", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:12" },
      { title: "Estrellas (Solo de Javert)", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "3:20" }
    ],
    "Hamilton": [
      { title: "Alexander Hamilton", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", duration: "3:56" },
      { title: "My Shot (La Oportunidad)", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", duration: "4:48" }
    ],
    "Jesucristo Superstar": [
      { title: "Canción de Judas (Superstar)", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", duration: "4:10" },
      { title: "No Sé Cómo Amarle", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", duration: "3:35" }
    ],
    "Despertar de Primavera (Amae Co.)": [
      { title: "Canción del Despertar", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", duration: "3:15" },
      { title: "Mamá, ¿Quién me Hizo Esto?", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", duration: "4:02" }
    ],
    "Sueño de una Noche de Verano": [
      { title: "Canción de los Duendes", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", duration: "2:58" },
      { title: "Puck y el Hechizo", audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", duration: "3:22" }
    ]
  };

  const tracks = trackTemplates[showTitle] || [];
  const stmt = db.prepare(`
    INSERT INTO tracks (show_id, title, audio_url, duration)
    VALUES (?, ?, ?, ?)
  `);

  tracks.forEach((track) => {
    stmt.run(showId, track.title, track.audio_url, track.duration, (err) => {
      if (err) {
        console.error('Error al insertar track:', err);
      }
    });
  });
  stmt.finalize();
}

function seedInstagramPosts() {
  console.log('Sembrando datos iniciales de feeds de Instagram...');

  const posts = [
    {
      username: "amae.company",
      post_url: "https://www.instagram.com/p/C_abcde1234/",
      image_url: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=500&q=80",
      caption: "¡Luces encendidas! Primer día de montaje técnico para nuestra producción original. El escenario de Amae Company ya está cobrando vida. 🎭⚡ #AmaeCo #TeatroMusical",
      section: "amae_company",
      likes: 124
    },
    {
      username: "amae.company",
      post_url: "https://www.instagram.com/p/C_fghij5678/",
      image_url: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=500&q=80",
      caption: "Concentración, sudor y armonías perfectas. Tras bastidores con el elenco oficial ensayando la gran escena final de 'Despertar de Primavera'. ¡No bajéis el telón! 🎙️❤️",
      section: "amae_company",
      likes: 98
    },
    {
      username: "teatro.amateur.amae",
      post_url: "https://www.instagram.com/p/C_klmno9012/",
      image_url: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=500&q=80",
      caption: "¡Gran estreno del Taller Municipal de Teatro Amateur! Qué orgullo ver a estos jóvenes talentos derrochando energía y magia en 'Sueño de una Noche de Verano'. ¡BRAVO! 🌟👏 #TeatroAmateur",
      section: "amateur",
      likes: 87
    },
    {
      username: "teatro.amateur.amae",
      post_url: "https://www.instagram.com/p/C_pqrst3456/",
      image_url: "https://images.unsplash.com/photo-1503095391755-141d056e3db2?auto=format&fit=crop&w=500&q=80",
      caption: "Clase abierta de expresión corporal e improvisación en el Taller Amateur de los sábados. La cantera del teatro musical viene pisando fuerte. ¡Inscripciones abiertas! 🎭✨",
      section: "amateur",
      likes: 64
    },
    {
      username: "nobajeiseltelon",
      post_url: "https://www.instagram.com/p/C_uvwxy7890/",
      image_url: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=500&q=80",
      caption: "El aplauso, ese momento mágico donde el público y el elenco se funden en una sola alma. Gracias a todos por acompañarnos cada fin de semana. ¡No bajéis el telón! 🎭❤️✨ #Teatro",
      section: "general",
      likes: 245
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO instagram_posts (username, post_url, image_url, caption, section, likes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  posts.forEach((post) => {
    stmt.run(post.username, post.post_url, post.image_url, post.caption, post.section, post.likes, (err) => {
      if (err) {
        console.error('Error al insertar instagram post:', err);
      }
    });
  });
  stmt.finalize();
  console.log('Feeds de Instagram sembrados.');
}

export default db;
