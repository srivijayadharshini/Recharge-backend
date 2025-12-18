const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  createUser,
  loginUser,
  getUserProfile,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// PUBLIC
router.post("/register", createUser);
router.post("/login", loginUser);

// PROTECTED USER
router.get("/profile", protect, getUserProfile);

// ADMIN
router.get("/", protect, authorize("Admin"), getUsers);
router.put("/:id", protect, authorize("Admin"), updateUser);
router.delete("/:id", protect, authorize("Admin"), deleteUser);

module.exports = router;
