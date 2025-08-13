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



// Route pour liker 
router.post("/:postId/like", (req, res) => {
  const { token } = req.body;

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    Post.findById(req.params.postId).then((post) => {
      if (!post) return res.json({ result: false, error: "Post not found" });

      const alreadyLiked = post.likes.includes(user._id);

      if (alreadyLiked) {
        post.likes = post.likes.filter(
          (id) => id.toString() !== user._id.toString()
        );
      } else {
        post.likes.push(user._id);
      }

      post.save().then((updatedPost) => {
        res.json({ result: true, likes: updatedPost.likes.length });
      });
    });
  });
});

//Route pour commenter 
router.post("/:postId/comment", (req, res) => {
  const { token, content } = req.body;

  if (!content || !content.trim()) {
    return res.json({ result: false, error: "Comment content is empty" });
  }

  User.findOne({ token }).then((user) => {
    if (!user) return res.json({ result: false, error: "User not found" });

    Post.findById(req.params.postId).then((post) => {
      if (!post) return res.json({ result: false, error: "Post not found" });

      post.comments.push({
        author: user._id,
        authorUsername: user.username,
        content,
      });

      post.save().then((updatedPost) => {
        res.json({ result: true, comments: updatedPost.comments });
      });
    });
  });
});

module.exports = router;
