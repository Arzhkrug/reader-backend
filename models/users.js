const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: String,
  email: String,
  password: String,
  statut: String,
  mode: String,
  profilPicture: String,
  token: String,
});

const User = mongoose.model("users", userSchema);

module.exports = User;
