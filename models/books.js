const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  title: String,
  synopsis: String,
  author: String,
  isbn: String,
  note: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  avis: String,
  cover: String,
});

const Book = mongoose.model("books", bookSchema);

module.exports = Book;
