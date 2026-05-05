const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema({
  swapiId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  height: String,
  mass: String,
  hairColor: String,
  skinColor: String,
  eyeColor: String,
  birthYear: String,
  gender: String,
  homeworld: String,
  films: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Character', characterSchema);
