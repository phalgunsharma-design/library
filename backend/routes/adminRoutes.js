import express from "express";
import User from "../models/User.js";
import Book from "../models/Book.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================
   ADMIN DASHBOARD STATS
   ===================== */
router.get("/stats", verifyToken, isAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalNormalUsers = await User.countDocuments({ role: "user" });
    const totalBooks = await Book.countDocuments();

    return res.json({
      totalUsers,
      totalAdmins,
      totalNormalUsers,
      totalBooks
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch stats" });
  }
});
/* =====================
   GET ALL USERS (ADMIN)
   ===================== */
router.get("/users", verifyToken, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch users" });
  }
});

/* =====================
   DELETE USER (ADMIN)
   ===================== */
router.delete("/users/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ message: "User deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete user" });
  }
});

/* =====================
   UPDATE USER ROLE
   ===================== */
router.put("/users/:id/role", verifyToken, isAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: "Failed to update role" });
  }
});

export default router;
