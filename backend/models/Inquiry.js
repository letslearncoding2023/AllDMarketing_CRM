const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        service: {
            type: String,
            required: true,
        },

        budget: {
            type: String,
            default: "",
        },

        message: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["New", "Contacted", "In Progress", "Completed"],
            default: "New",
        },
    },
    {
        timestamps: true,
    }
);

replies: [
  {
    message: {
      type: String,
      required: true,
    },
    sentAt: {
      type: Date,
      default: Date.now,
    },
    sentBy: {
      type: String,
      default: "Admin",
    },
  },
],

module.exports = mongoose.model("Inquiry", inquirySchema);