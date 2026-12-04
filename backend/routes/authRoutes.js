
const express = require("express");
const router = express.Router();

const {
  adminLogin,
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
} = require("../controllers/authController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public login
router.post("/login", adminLogin);

// Protected admin routes
router.get("/profile", protect, authorize("admin"), getAdminProfile);

router.put("/profile", protect, authorize("admin"), updateAdminProfile);

router.put(
  "/change-password",
  protect,
  authorize("admin"),
  changeAdminPassword
);

module.exports = router;
