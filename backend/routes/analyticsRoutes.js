
const express = require("express");
const router = express.Router();

const {
  getAnalyticsOverview,
} = require("../controllers/analyticsController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

router.get(
  "/overview",
  protect,
  authorize("admin"),
  getAnalyticsOverview
);

module.exports = router;
