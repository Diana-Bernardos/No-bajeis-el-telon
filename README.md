# 🎭 No bajéis el telón

Plataforma web responsiva de contenidos de teatro musical para **Amae Company** y el programa de **Teatro Amateur**.

---

## ✨ Características

- **Catálogo dinámico** de obras musicales con filtrado por categoría
- **Reproductor de audio** flotante y global integrado
- **Reproductor de tráiler** (YouTube/Vimeo) en modal
- **Sección destacada de Amae Company** con su propia identidad visual
- **Sección de Teatro Amateur** para talleres y producciones comunitarias
- **Feed de Instagram dinámico** por sección con formulario para subir nuevas publicaciones
- **Formulario de contacto** con persistencia en base de datos SQLite
- **Diseño "Broadway Noir"** con animaciones fluidas, glassmorphism y transiciones spring
- **100% Responsivo** para móvil, tablet y escritorio

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Base de datos | SQLite (sqlite3) |
| Estilos | CSS Vanilla con variables HSL |
| Iconos | Lucide React |
| Animaciones | IntersectionObserver + CSS Bezier |

---

## 🚀 Instalación y Puesta en Marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/Diana-Bernardos/No-bajeis-el-telon.git
cd No-bajeis-el-telon
```

### 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd ../frontend
npm install
```

### 4. Arrancar el Backend

```bash
cd backend
npm run dev
```

El servidor arranca en `http://localhost:5000`. La base de datos SQLite se crea y semilla automáticamente al primer inicio.

### 5. Arrancar el Frontend

En otra terminal:

```bash
cd frontend
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

---

## 📁 Estructura del Proyecto

```
No-bajeis-el-telon/
├── backend/
│   ├── src/
│   │   ├── config/db.js        # SQLite: tablas y semillado automático
│   │   ├── routes/api.js       # Endpoints REST de la API
│   │   └── index.js            # Servidor Express
│   ├── .env                    # Puerto del servidor (no incluido en git)
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── ShowCard.jsx
    │   │   ├── ShowDetailsModal.jsx
    │   │   ├── AudioPlayer.jsx
    │   │   ├── InstagramFeed.jsx
    │   │   ├── ContactForm.jsx
    │   │   └── SectionWrapper.jsx
    │   ├── hooks/
    │   │   └── useScrollReveal.js
    │   ├── App.jsx
    │   ├── index.css           # Sistema de diseño con variables CSS
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## 🎨 Personalización de la Marca

Edita el bloque `:root` en `frontend/src/index.css` para adaptar los colores a tu identidad visual de Canva:

```css
:root {
  --color-accent-gold: hsl(45, 65%, 52%);  /* Tu color principal */
  --color-accent-red:  hsl(358, 77%, 41%); /* Tu color secundario */
  --font-title: 'Playfair Display', serif;  /* Tu tipografía de títulos */
  --font-body:  'Inter', sans-serif;        /* Tu tipografía de texto */
}
```

---

## 📸 Feeds de Instagram

En cada sección de la web encontrarás un botón **"+ Subir Feed"** que permite añadir publicaciones de Instagram en tiempo real directamente a la base de datos, sin necesidad de configurar ninguna API externa de Meta.

---

## 📄 Licencia

© 2026 No bajéis el telón · Amae Company. Todos los derechos reservados.
