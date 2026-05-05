const express = require('express');
const router = express.Router();
const swController = require('../controllers/starWarsController');

// Rutas para BD local
router.get('/', swController.getLocalCharacters);
router.get('/:id', swController.getLocalCharacter);
router.post('/', swController.saveCharacter);
router.put('/:id', async (req, res) => {
  try {
    const Character = require('../models/Character');
    const character = await Character.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(character);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar personaje' });
  }
});
router.delete('/:id', swController.deleteLocalCharacter);

module.exports = router;
