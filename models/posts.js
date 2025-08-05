const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
  author: String,
  content: String,
  likes: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  comments: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  createdAt: Date,
});

const Post = mongoose.model("posts", postSchema);

module.exports = Post;
