const express = require("express");
const router = express.Router();
const Book = require("../models/books");

router.post("/", (req, res) => {
  const { title, synopsis, author, genre, isbn, cover } = req.body;

  //vérifie les ISBN déjà présents pour éviter les doublons
  Book.findOne({ isbn }).then((existingBook) => {
    if (existingBook) {
      return res.status(409).json({ error: "Livre déjà présent dans la DB." });
    }

    const newBook = new Book({
      title,
      synopsis,
      author,
      isbn,
      cover,
      note: null,
      avis: null,
    });

    newBook
      .save()
      .then((savedBook) => res.json(savedBook))
      .catch((err) => {
        console.error("Erreur lors de l'ajout :", err.message);
        res.status(500).json({ error: "Erreur serveur" });
      });
  });
});

// route GET pour récupérer tous les livres en BDD
router.get("/", (req, res) => {
  const { author, title } = req.query;

  let filter = {};

  if (author) {
    filter.author = { $regex: author, $options: "i" };
  }

  if (title) {
    filter.title = { $regex: title, $options: "i" };
  }

  Book.find(filter)
  .then((books) => {
    console.log("data reçue:", books);
    res.json({ result: true, books: books });
  });

});

module.exports = router;
