const mongoose = require("mongoose");

const userLibrarySchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
  book: { type: mongoose.Schema.Types.ObjectId, ref: "books", required: true },
  category: String, // Exemple : 'BD', 'Manga', 'Wishlist', etc.
  note: Number,
  avis: String,
});

const UserLibrary = mongoose.model("userLibrary", userLibrarySchema);
module.exports = UserLibrary;
