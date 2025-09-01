const express = require("express");
const router = express.Router();
const Book = require("../models/books");

//Ajout d'un livre à la BDD
router.post("/", (req, res) => {
  const { title, synopsis, author, publishedDate, isbn, cover } = req.body;
  console.log(req.body);
  //vérifie les ISBN déjà présents pour éviter les doublons
  Book.findOne({ isbn }).then((existingBook) => {
    if (existingBook) {
      return res.json({
        error: "Livre déjà présent dans DB",
        existingBookId: existingBook._id,
      });
    }

    const newBook = new Book({
      title,
      synopsis,
      author,
      publishedDate,
      isbn,
      cover,
      note: null,
      avis: null,
    });

    newBook.save().then((savedBook) => {
      console.log("data envoyées :", savedBook);
      res.json(savedBook);
    });
  });
});

//Trouver un livre via ID
router.get("/:id", (req, res) => {
  const bookId = req.params.id;

  Book.findById(bookId).then((book) => {
    if (!book) return res.status(404).json({ error: "Livre non trouvé" });
    res.json(book);
  });
});

// route GET pour récupérer tous les livres en BDD selon filtre de recherche
router.get("/", (req, res) => {
  const { author, title } = req.query;

  let filter = {};

  if (author) {
    filter.author = { $regex: author, $options: "i" };
  }

  if (title) {
    filter.title = { $regex: title, $options: "i" };
  }

  Book.find(filter).then((books) => {
    console.log("data reçue:", books);
    res.json({ result: true, books: books });
  });
});

module.exports = router;
