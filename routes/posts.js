const express = require("express");
const router = express.Router();
const Post = require("../models/posts");
const User = require("../models/users");
// route pour créer un post
router.post("/", (req, res) => {
  const { token, post } = req.body;

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    new Post({
      author: user._id,
      authorUsername: user.username,
      authorProfilePicture: user.profilPicture || null,
      content: post,
      createdAt: new Date(),
    })
      .save()
      .then((post) => res.json({ result: true, post }));
  });
});

// route du feed global, du plus récent au plus ancien
router.get("/", (req, res) => {
  Post.find()
    .sort({ createdAt: "desc" })
    .then((posts) => {
      res.json({ result: true, content: posts });
      console.log(posts);
    });
});

// Route pour récupérer les posts de l'utilisateur à partir du token
router.get("/posts/:token", (req, res) => {
  User.findOne({ token: req.params.token }).then((user) => {
    if (user) {
      Post.find({ author: user._id }).then((posts) => {
        res.json({ result: true, posts });
        console.log(posts);
      });
    } else {
      res.json({ result: false, error: "User not found" });
    }
  });
});

module.exports = router;
