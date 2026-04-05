import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/Book.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Home Page – Show Books + Search
app.get("/", async (req, res) => {
  const search = req.query.search || "";
  const books = await Book.find({
    title: { $regex: search, $options: "i" }
  });
  res.render("index", { books });
});

// Add Book Page
app.get("/add", (req, res) => {
  res.render("add");
});

// Add Book Logic
app.post("/add", async (req, res) => {
  await Book.create(req.body);
  res.redirect("/");
});

// Delete Book
app.get("/delete/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
