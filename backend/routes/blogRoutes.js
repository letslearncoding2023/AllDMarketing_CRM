
const express = require("express");
const router = express.Router();

const {
  createBlog,
  getBlogs,
  getPublishedBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public routes
router.get("/published", getPublishedBlogs);
router.get("/slug/:slug", getBlogBySlug);

// Admin protected routes
router.get("/", protect, authorize("admin"), getBlogs);
router.post("/", protect, authorize("admin"), createBlog);
router.put("/:id", protect, authorize("admin"), updateBlog);
router.delete("/:id", protect, authorize("admin"), deleteBlog);

module.exports = router;
