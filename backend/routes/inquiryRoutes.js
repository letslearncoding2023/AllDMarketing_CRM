const express = require("express");
const router = express.Router();

const {
  createInquiry,
  getAllInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
  sendInquiryReply,
} = require("../controllers/inquiryController");

// Authentication middleware
const { protect, authorize } = require("../middleware/authMiddleware");

// Public route - Contact form submit
router.post("/", createInquiry);

// Admin protected routes
router.get("/", protect, authorize("admin"), getAllInquiries);
router.get("/:id", protect, authorize("admin"), getInquiryById);
router.put("/:id", protect, authorize("admin"), updateInquiry);
router.delete("/:id", protect, authorize("admin"), deleteInquiry);
router.post("/:id/reply", protect, authorize("admin"), sendInquiryReply);
module.exports = router;
