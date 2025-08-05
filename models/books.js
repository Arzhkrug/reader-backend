const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  title: String,
  synopsis: String,
  author: String,
  note: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  avis: String,
  genre: String,
});

const Book = mongoose.model("books", bookSchema);

module.exports = Book;
