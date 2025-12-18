const express = require("express");
const router = express.Router();

// TEMP test handler (NO controller)
router.get("/history", (req, res) => {
  res.json({ message: "Recharge history route working" });
});

module.exports = router;
