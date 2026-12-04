
const Newsletter = require("../models/Newsletter");

// PUBLIC: Subscribe
const subscribeNewsletter = async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const existingSubscriber = await Newsletter.findOne({ email });

    if (existingSubscriber) {
      if (existingSubscriber.status === "Active") {
        return res.status(409).json({
          success: false,
          message: "This email is already subscribed.",
        });
      }

      existingSubscriber.status = "Active";
      existingSubscriber.subscribedAt = new Date();

      await existingSubscriber.save();

      return res.status(200).json({
        success: true,
        message: "Your subscription has been reactivated.",
      });
    }

    await Newsletter.create({ email });

    return res.status(201).json({
      success: true,
      message: "Successfully subscribed to our newsletter!",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already subscribed.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to subscribe right now.",
    });
  }
};

// ADMIN: Get all subscribers
const getNewsletterSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: subscribers.length,
      subscribers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: Delete subscriber
const deleteNewsletterSubscriber = async (req, res) => {
  try {
    const subscriber = await Newsletter.findByIdAndDelete(
      req.params.id
    );

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subscriber deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  subscribeNewsletter,
  getNewsletterSubscribers,
  deleteNewsletterSubscriber,
};
