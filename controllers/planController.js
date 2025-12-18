const Plan = require("../models/Plan");

/* =========================
   CREATE PLAN (ADMIN)
========================= */
const createPlan = async (req, res) => {
  try {
    const plan = await Plan.create(req.body);
    res.status(201).json(plan);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Plan already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET ALL PLANS
========================= */
const getPlans = async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET PLAN BY ID
========================= */
const getPlanById = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   UPDATE PLAN (ADMIN)
========================= */
const updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   DELETE PLAN (ADMIN)
========================= */
const deletePlan = async (req, res) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ message: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPlan,
  getPlans,
  getPlanById,
  updatePlan,
  deletePlan,
};
