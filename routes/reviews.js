var express = require("express");
var router = express.Router();

const User = require("../models/users");
const Review = require("../models/review");
const { checkBody } = require("../modules/checkBody");

router.post("/", (req, res) => {
  const { token, bookId, rating, review } = req.body;
  console.log("reçu: ", req.body);
  if (!checkBody(req.body, ["token", "review", "bookId", "rating"])) {
    res.json({ result: false, error: "Missing or empty fields" });
    return;
  }

  User.findOne({ token }).then((user) => {
    if (user === null) {
      res.json({ result: false, error: "User not found" });
      return;
    }

    const newReview = new Review({
      author: user._id,
      book: bookId,
      review,
      rating,
      createdAt: new Date(),
    });

    newReview.save().then((newDoc) => {
      res.json({ result: true, review: newDoc });
    });
  });
});

router.get("/:bookId", (req, res) => {
  Review.find({ book: req.params.bookId }) // Populate and select specific fields to return (for security purposes)
    .populate("author", "username")
    .sort({ createdAt: "desc" })
    .then((reviews) => {
      let total = 0;
      for (let i = 0; i < reviews.length; i++) {
        total += reviews[i].rating;
      }

      const totalReviews = reviews.length;
      const averageRating =
        totalReviews > 0 ? (total / totalReviews).toFixed(1) : 0;

      res.json({
        reviews,
        averageRating,
        totalReviews,
      });
    });
});

module.exports = router;
