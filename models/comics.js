const mongoose = require('mongoose');

const comicSchema = mongoose.Schema({
  title: String,
  synopsis: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
  note: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
  avis: String,
  genre: String,
});

const Comic = mongoose.model('comics', comicSchema);

module.exports = Comic;