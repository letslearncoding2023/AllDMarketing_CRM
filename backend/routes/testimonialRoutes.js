
const express = require("express");
const router = express.Router();

const {
  createTestimonial,
  getTestimonials,
  getPublishedTestimonials,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public route
router.get("/published", getPublishedTestimonials);

// Admin routes
router.get("/", protect, authorize("admin"), getTestimonials);
router.post("/", protect, authorize("admin"), createTestimonial);
router.put("/:id", protect, authorize("admin"), updateTestimonial);
router.delete("/:id", protect, authorize("admin"), deleteTestimonial);

module.exports = router;
