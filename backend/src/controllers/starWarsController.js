const axios = require('axios');
const Character = require('../models/Character');

const SWAPI_BASE_URL = process.env.SWAPI_BASE_URL;
const VISUAL_GUIDE_BASE_URL = 'https://starwars-visualguide.com/assets/img/characters';

// Función auxiliar para extraer ID de URL de SWAPI
const extractIdFromUrl = (url) => {
  const match = url.match(/\/(\d+)\/$/);
  return match ? match[1] : null;
};

// Función para enriquecer datos con imagen y información adicional
const enrichCharacterData = (character) => {
  const characterId = extractIdFromUrl(character.url);
  return {
    ...character,
    image: characterId ? `${VISUAL_GUIDE_BASE_URL}/${characterId}.jpg` : null,
    characterId: characterId
  };
};

// Obtener personajes de SWAPI
exports.getAllCharactersFromSWAPI = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const response = await axios.get(`${SWAPI_BASE_URL}/people/?page=${page}`);
    
    // Enriquecer los datos con imágenes
    const enrichedResults = response.data.results.map(character => enrichCharacterData(character));
    
    res.json({
      ...response.data,
      results: enrichedResults
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener personajes de SWAPI' });
  }
};

// Obtener un personaje específico de SWAPI
exports.getCharacterFromSWAPI = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${SWAPI_BASE_URL}/people/${id}/`);
    const enrichedData = enrichCharacterData(response.data);
    res.json(enrichedData);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener personaje de SWAPI' });
  }
};

// Guardar personaje en BD local
exports.saveCharacter = async (req, res) => {
  try {
    const { swapiId, name, height, mass, hairColor, skinColor, eyeColor, birthYear, gender, homeworld, films } = req.body;
    
    let character = await Character.findOne({ swapiId });
    
    if (character) {
      character = await Character.findByIdAndUpdate(character._id, req.body, { new: true });
    } else {
      character = new Character(req.body);
      await character.save();
    }
    
    res.json(character);
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar personaje' });
  }
};

// Obtener personajes de BD local
exports.getLocalCharacters = async (req, res) => {
  try {
    const characters = await Character.find();
    res.json(characters);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener personajes locales' });
  }
};

// Obtener un personaje local específico
exports.getLocalCharacter = async (req, res) => {
  try {
    const character = await Character.findById(req.params.id);
    if (!character) {
      return res.status(404).json({ error: 'Personaje no encontrado' });
    }
    res.json(character);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener personaje local' });
  }
};

// Eliminar personaje local
exports.deleteLocalCharacter = async (req, res) => {
  try {
    const character = await Character.findByIdAndDelete(req.params.id);
    if (!character) {
      return res.status(404).json({ error: 'Personaje no encontrado' });
    }
    res.json({ message: 'Personaje eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar personaje' });
  }
};
