const express = require('express');
const router = express.Router();
const swController = require('../controllers/starWarsController');

// Rutas SWAPI (API externa)
router.get('/characters', swController.getAllCharactersFromSWAPI);
router.get('/characters/:id', swController.getCharacterFromSWAPI);

module.exports = router;
