const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || '';

// News model
const newsSchema = new mongoose.Schema({
  title: String,
  excerpt: String,
  body: String,
  category: String,
  image: String,
  createdAt: { type: Date, default: Date.now }
});
const News = mongoose.model('News', newsSchema);

// In-memory fallback data
let fallbackNews = [
  {
    _id: '1',
    title: 'Noticia de ejemplo: Lanzamiento listo',
    excerpt: 'Esta es una noticia de ejemplo añadida automáticamente. ¡Bienvenida!',
    body: 'Contenido de la noticia de ejemplo. Aquí puedes poner texto, imágenes y todo lo que necesites.',
    category: 'General',
    image: '',
    createdAt: new Date()
  }
];

async function start(){
  if(MONGO_URI){
    try{
      await mongoose.connect(MONGO_URI, { dbName: 'noticias_db' });
      console.log('Conectado a MongoDB');
      // seed if empty
      const count = await News.countDocuments();
      if(count === 0){
        await News.create({
          title: 'Noticia de ejemplo: Bienvenida desde MongoDB',
          excerpt: 'Noticia seed creada en la base de datos.',
          body: 'Esta noticia fue creada automáticamente al iniciar el servidor porque la colección estaba vacía.',
          category: 'General',
          image: '',
        });
        console.log('Seed: noticia creada en MongoDB');
      }
    }catch(err){
      console.error('Error conectando a MongoDB, usando datos en memoria. Error:', err.message);
    }
  } else {
    console.log('No se proporcionó MONGO_URI — usando datos en memoria.');
  }

  // Routes
  app.get('/api/news', async (req, res) => {
    if(mongoose.connection.readyState === 1){
      const items = await News.find().sort({createdAt:-1}).lean();
      return res.json(items);
    }
    return res.json(fallbackNews);
  });

  app.get('/api/news/:id', async (req, res) => {
    const { id } = req.params;
    if(mongoose.connection.readyState === 1){
      const item = await News.findById(id).lean().catch(()=>null);
      if(!item) return res.status(404).json({message:'Not found'});
      return res.json(item);
    }
    const item = fallbackNews.find(n => n._id === id || String(n._id) === id);
    if(!item) return res.status(404).json({message:'Not found'});
    return res.json(item);
  });

  app.post('/api/news', async (req, res) => {
    const data = req.body;
    if(mongoose.connection.readyState === 1){
      const created = await News.create(data);
      return res.status(201).json(created);
    }
    // in-memory add
    const id = String(fallbackNews.length + 1);
    const it = { _id: id, ...data, createdAt: new Date() };
    fallbackNews.unshift(it);
    return res.status(201).json(it);
  });

  // Serve static frontend in production (if built)
  app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));
  app.get('*', (req, res) => {
    const indexHtml = path.join(__dirname, '..', 'frontend', 'build', 'index.html');
    if (require('fs').existsSync(indexHtml)) {
      res.sendFile(indexHtml);
    } else {
      res.status(404).send({ message: 'Frontend no construido. Ejecuta frontend por separado con npm start.' });
    }
  });

  app.listen(PORT, ()=>console.log(`Backend escuchando en http://localhost:${PORT}`));
}

start();
