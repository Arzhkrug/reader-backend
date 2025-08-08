const express = require("express");
const router = express.Router();
const UserLibrary = require("../models/userLibrary");
const User = require("../models/users");

router.post("/", (req, res) => {
  const { token, bookId, category, note, avis } = req.body;

  // Trouver l'utilisateur à partir du token
  User.findOne({ token }).then((user) => {
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé." });
    }

    // Vérifie s'il a déjà ce livre
    UserLibrary.findOne({ user: user._id, book: bookId }).then(
      (existingBook) => {
        if (existingBook) {
          return res.status(409).json({ error: "Déjà dans la bibliothèque." });
        }

        const newEntry = new UserLibrary({
          user: user._id,
          book: bookId,
          category,
          note,
          avis,
        });

        newEntry
          .save()
          .then((savedEntry) => res.json(savedEntry))
          .catch((err) => res.status(500).json({ error: "Erreur serveur" }));
      }
    );
  });
});
router.get("/:token/:category", (req, res) => {
  const token = req.params.token;
  const category = req.params.category;

  const validCategories = ["Livres", "BD", "Mangas"];
  if (!validCategories.includes(category)) {
    return res.status(400).json({ error: "Catégorie invalide" });
  }

  // Trouver l'utilisateur par token
  User.findOne({ token })
    .then((user) => {
      if (!user) {
        return res.json({ error: "Utilisateur non trouvé." });
      }

      // Trouver les livres dans UserLibrary pour cet utilisateur et cette catégorie
      UserLibrary.find({ user: user._id, category })
        .populate("book")
        .then((userLibrary) => {
          res.json(userLibrary);
        });
    })
    .catch((err) => {
      console.error(err);
      res.json({ error: "Erreur serveur" });
    });
});

module.exports = router;
