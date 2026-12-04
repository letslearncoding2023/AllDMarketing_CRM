
const express = require("express");
const router = express.Router();

const {
  subscribeNewsletter,
  getNewsletterSubscribers,
  deleteNewsletterSubscriber,
} = require("../controllers/newsletterController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public subscription route
router.post("/subscribe", subscribeNewsletter);

// Admin routes
router.get("/", protect, authorize("admin"), getNewsletterSubscribers);
router.delete("/:id", protect, authorize("admin"), deleteNewsletterSubscriber);

module.exports = router;
