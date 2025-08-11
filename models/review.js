const mongoose = require("mongoose");

const reviewSchema = mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  authorUsername: String,
  authorProfilePicture: String,
  book: { type: mongoose.Schema.Types.ObjectId, ref: "books" },
  review: { type: String, maxlength: 1000 },
  rating: Number,
  createdAt: Date,
});

const Review = mongoose.model("review", reviewSchema);

module.exports = Review;
