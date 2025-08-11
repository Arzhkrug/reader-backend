const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  title: String,
  synopsis: String,
  author: String,
  publishedDate: String,
  isbn: String,
  rating: Number,
  review: String,
  cover: String,
});

const Book = mongoose.model("books", bookSchema);

module.exports = Book;
