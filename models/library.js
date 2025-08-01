const mongoose = require('mongoose');

const librarySchema = mongoose.Schema({
  books: { type: mongoose.Schema.Types.ObjectId, ref: 'books' },
  comics: { type: mongoose.Schema.Types.ObjectId, ref: 'comics' },
  mangas: { type: mongoose.Schema.Types.ObjectId, ref: 'mangas' },
});

const Library = mongoose.model('libraries', librarySchema);

module.exports = Library;