const protect = require("./authMiddleware");

const adminOnly = (req, res, next) => {
  protect(req, res, () => {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }
    next();
  });
};

module.exports = adminOnly;