const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  createPlan,
  getPlans,
  getPlanById,
  updatePlan,
  deletePlan,
} = require("../controllers/planController");

// PUBLIC
router.get("/", getPlans);
router.get("/:id", getPlanById);

// ADMIN
router.post("/", protect, authorize("Admin"), createPlan);
router.put("/:id", protect, authorize("Admin"), updatePlan);
router.delete("/:id", protect, authorize("Admin"), deletePlan);

module.exports = router;
