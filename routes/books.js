const express = require("express");
const router = express.Router();
const Book = require("../models/books");

router.post("/", (req, res) => {
  const { title, synopsis, author, genre } = req.body;

  const newBook = new Book({
    title,
    synopsis,
    author,
    genre,
    note: null,
    avis: null,
  });

  newBook
    .save()
    .then((savedBook) => {
      res.json(savedBook);
    })
    .catch((error) => {
      console.log("Erreur lors de l'ajout :", error.message);
      res.status(500).json({ error: "Erreur serveur" });
    });
});

module.exports = router;
