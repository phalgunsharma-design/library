import multer from "multer";
import csv from "csv-parser";
import fs from "fs";
import express from "express";
import Book from "../models/Book.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================
   IMPORT BOOKS FROM CSV (ADMIN)
   ===================== */

const upload = multer({ dest: "uploads/" });

router.post(
  "/import",
  verifyToken,
  isAdmin,
  upload.single("file"),
  async (req, res) => {
    try {
      const books = [];

      fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", row => {
          if (row.title && row.author && row.isbn && row.price) {
            books.push({
              title: row.title,
              author: row.author,
              isbn: row.isbn,
              price: Number(row.price),
              stock: Number(row.stock || 0)
            });
          }
        })
        .on("end", async () => {
          await Book.insertMany(books);
          fs.unlinkSync(req.file.path); // cleanup file
          res.json({ message: "Books imported successfully", count: books.length });
        });
    } catch (err) {
      res.status(500).json({ error: "CSV import failed" });
    }
  }
);


/* =========================
   GET BOOKS (User + Admin)
   Supports search by title or ISBN
   ========================= */
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";

    const books = await Book.find({
      $or: [
        { title: { $regex: search, $options: "i" } },
        { isbn: { $regex: search, $options: "i" } }
      ]
    });

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   ADD BOOK (Admin only)
   ========================= */
router.post(
  "/",
  verifyToken,
  isAdmin,
  async (req, res) => {
    try {
      const { title, author, isbn, publisher, year, price } = req.body;

      if (!title || !author || !isbn || !price) {
        return res.status(400).json({ error: "Required fields missing" });
      }

      const book = await Book.create({
        title,
        author,
        isbn,
        publisher,
        year,
        price
      });

      res.status(201).json(book);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

/* =========================
   DELETE BOOK (Admin only)
   ========================= */
router.delete(
  "/:id",
  verifyToken,
  isAdmin,
  async (req, res) => {
    try {
      await Book.findByIdAndDelete(req.params.id);
      res.json({ message: "Book deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
