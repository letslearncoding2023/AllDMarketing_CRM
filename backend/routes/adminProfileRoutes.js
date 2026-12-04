
const express = require("express");
const router = express.Router();

const {
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
} = require("../controllers/adminProfileController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// All routes require admin login
router.use(protect, authorize("admin"));

router.get("/", getAdminProfile);
router.put("/", updateAdminProfile);
router.put("/change-password", changeAdminPassword);

module.exports = router;
