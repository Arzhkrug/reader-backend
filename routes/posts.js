const express = require("express");
const router = express.Router();
const Post = require("../models/posts");
const User = require("../models/users");

// Créer un post
router.post("/", (req, res) => {
  const { token, post } = req.body;

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    new Post({
      author: user._id,
      authorUsername: user.username,
      authorToken: user.token,
      authorProfilePicture: user.profilPicture || null,
      content: post,
      createdAt: new Date(),
    })
      .save()
      .then((posts) => res.json({ result: true, posts }));
  });
});

// Feed global
router.get("/", (req, res) => {
  Post.find()
    .sort({ createdAt: "desc" })
    .then((posts) => res.json({ result: true, posts })); // <<--- posts (pas content)
});

// Posts d’un user via token
router.get("/:token", (req, res) => {
  const { token } = req.params;

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    Post.find({ author: user._id })
      .sort({ createdAt: "desc" })
      .then((posts) => res.json({ result: true, posts }));
  });
});

// route pour mettre à jour la photo dans les posts
router.put("/update-avatar/:token", (req, res) => {
  const { token } = req.params;
  const { profilPicture } = req.body;

  if (!profilPicture) {
    return res.json({ result: false, error: "Missing profilPicture" });
  }

  User.findOne({ token })
    .then((user) => {
      if (!user) return res.json({ result: false, error: "User not found" });

      return Post.updateMany(
        { author: user._id },
        { $set: { authorProfilePicture: profilPicture } }
      );
    })
    .then((result) => {
      if (!result) return;
      res.json({
        result: true,
        message: "Avatar mis à jour",
      });
    })
    .catch((err) => {
      res.json({ result: false, error: err.message });
    });
});

// Supprimer un post
router.delete("/:postId/:token", (req, res) => {
  const { postId, token } = req.params;

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    Post.findOneAndDelete({ _id: postId, author: user._id })
      .then((deleted) => {
        if (!deleted)
          return res.json({ result: false, error: "No post to delete" });
        res.json({ result: true });
      })
      .catch((err) => res.json({ result: false, error: err.message }));
  });
});

module.exports = router;
