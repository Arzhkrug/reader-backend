require("dotenv").config();
require("./models/connection");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

 // à voir si on require ici ou dans la route directement

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var userLibraryRouter = require("./routes/userLibrary");

// const fileUpload = require('express-fileupload');
// app.use(fileUpload());

var app = express();

const cors = require("cors");
app.use(cors());

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/userLibrary", userLibraryRouter);
const booksRoutes = require("./routes/books");
app.use("/books", booksRoutes);
const userLibraryRoutes = require("./routes/userLibrary");
app.use("/userLibrary", userLibraryRoutes);
const reviewsRoutes = require("./routes/reviews");
app.use("/reviews", reviewsRoutes);
module.exports = app;
