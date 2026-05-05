require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const starWarsRoutes = require('./routes/starWars');
const characterRoutes = require('./routes/characters');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch(err => console.error('Error conectando a BD:', err));

// Rutas
app.use('/api/star-wars', starWarsRoutes);
app.use('/api/characters', characterRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend está funcionando' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
