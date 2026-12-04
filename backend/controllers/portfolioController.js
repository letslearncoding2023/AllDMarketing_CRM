
const Portfolio = require("../models/Portfolio");

const createSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Create Portfolio
exports.createPortfolio = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      image,
      tags,
      liveUrl,
      visual,
      status,
    } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, category and description are required",
      });
    }

    const baseSlug = createSlug(title);
    let slug = baseSlug;
    let count = 1;

    while (await Portfolio.exists({ slug })) {
      slug = `${baseSlug}-${count++}`;
    }

    const portfolio = await Portfolio.create({
      title,
      slug,
      category,
      description,
      image: image || "",
      tags: Array.isArray(tags) ? tags : [],
      liveUrl: liveUrl || "",
      visual: visual || "default",
      status: status || "Draft",
    });

    res.status(201).json({
      success: true,
      message: "Portfolio project created successfully",
      portfolio,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Portfolio Projects (Admin)
exports.getAllPortfolio = async (req, res) => {
  try {
    const projects = await Portfolio.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Published Projects (Public)
exports.getPublishedPortfolio = async (req, res) => {
  try {
    const projects = await Portfolio.find({
      status: "Published",
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Project
exports.getPortfolioBySlug = async (req, res) => {
  try {
    const project = await Portfolio.findOne({
      slug: req.params.slug,
      status: "Published",
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Portfolio project not found",
      });
    }

    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Portfolio
exports.updatePortfolio = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "category",
      "description",
      "image",
      "tags",
      "liveUrl",
      "visual",
      "status",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const project = await Portfolio.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Portfolio project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio updated successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Portfolio
exports.deletePortfolio = async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Portfolio project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
