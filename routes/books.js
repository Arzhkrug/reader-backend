const express = require("express");
const router = express.Router();
const Book = require("../models/books");

router.post("/", (req, res) => {
  const { title, synopsis, author, isbn, cover } = req.body;
  console.log(req.body);
  //vérifie les ISBN déjà présents pour éviter les doublons
  Book.findOne({ isbn }).then((existingBook) => {
    if (existingBook) {
      return res
        .status(409)
        .json(console.log("Livre déjà présent dans la DB."));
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
      .then((savedBook) => {
        console.log("data envoyées :", savedBook);
        res.json(savedBook);
      })
      .catch((err) => {
        console.error("Erreur lors de l'ajout :", err.message);
        res.status(500).json({ error: "Erreur serveur" });
      });
  });
});

module.exports = router;
