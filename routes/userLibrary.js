const express = require("express");
const router = express.Router();
const UserLibrary = require("../models/userLibrary");
const User = require("../models/users"); // ← Ajoute ça !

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
          user: user._id, // 👈 Ici on met bien l’ObjectId attendu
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

module.exports = router;
