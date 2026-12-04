
const express = require("express");
const router = express.Router();

const {
  createPortfolio,
  getAllPortfolio,
  getPublishedPortfolio,
  getPortfolioBySlug,
  updatePortfolio,
  deletePortfolio,
} = require("../controllers/portfolioController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public routes
router.get("/published", getPublishedPortfolio);
router.get("/slug/:slug", getPortfolioBySlug);

// Admin protected routes
router.get("/", protect, authorize("admin"), getAllPortfolio);
router.post("/", protect, authorize("admin"), createPortfolio);
router.put("/:id", protect, authorize("admin"), updatePortfolio);
router.delete("/:id", protect, authorize("admin"), deletePortfolio);

module.exports = router;
