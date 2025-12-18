const Recharge = require("../models/Recharge");
const User = require("../models/User");

/* =========================
   CREATE RECHARGE
========================= */
const createRecharge = async (req, res) => {
  try {
    const { mobileNumber, operator, planName, amount } = req.body;
    const userId = req.user.id;

    // Get user details
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate transaction ID
    const transactionId = 'TXN' + Date.now().toString().slice(-8);

    // Create recharge record
    const recharge = await Recharge.create({
      userId,
      userName: user.name,
      mobileNumber,
      operator,
      planName,
      amount: parseInt(amount),
      status: "success", // Simulate success for now
      transactionId,
    });

    res.status(201).json({
      message: "Recharge successful",
      recharge,
      transactionId,
    });
  } catch (error) {
    console.error("Recharge Error:", error);
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET USER RECHARGES
========================= */
const getUserRecharges = async (req, res) => {
  try {
    const userId = req.user.id;
    const recharges = await Recharge.find({ userId }).sort({ createdAt: -1 });
    res.json(recharges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET ALL RECHARGES (ADMIN)
========================= */
const getAllRecharges = async (req, res) => {
  try {
    const recharges = await Recharge.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.json(recharges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   UPDATE RECHARGE STATUS (ADMIN)
========================= */
const updateRechargeStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const recharge = await Recharge.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!recharge) {
      return res.status(404).json({ message: "Recharge not found" });
    }
    res.json(recharge);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRecharge,
  getUserRecharges,
  getAllRecharges,
  updateRechargeStatus,
};
