const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  authorUsername: String,
  authorToken: String,
  authorProfilePicture: String,
  authorStatut: String,
  content: String,
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
   comments: [
    {
      author: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
      authorUsername: String,
      content: String,
      createdAt:  Date,
    }
  ],
  createdAt: Date,
});

const Post = mongoose.model("posts", postSchema);

module.exports = Post;
