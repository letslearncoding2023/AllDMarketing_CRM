
const transporter = require("../config/mailConfig");
const Inquiry = require("../models/Inquiry");

// CREATE INQUIRY - Contact Form
exports.createInquiry = async (req, res) => {
  try {
    const { name, email, phone, service, budget, message } = req.body;

    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, service, and message are required fields",
      });
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      service,
      budget,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL INQUIRIES
exports.getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: inquiries.length,
      inquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE INQUIRY
exports.getInquiryById = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      inquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE INQUIRY STATUS
exports.updateInquiry = async (req, res) => {
  try {
    const allowedStatuses = [
      "New",
      "Contacted",
      "In Progress",
      "Completed",
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry status",
      });
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inquiry status updated",
      inquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE INQUIRY
exports.deleteInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const sendInquiryReply = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required",
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    const escapeHTML = (value) =>
      String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]);

    const safeMessage = escapeHTML(message.trim());
    const safeName = escapeHTML(inquiry.name || "Customer");

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: inquiry.email,
      subject: "Response to Your Inquiry - ALLDMARKETING",
      html: `
        <div style="font-family:Arial,sans-serif;padding:25px;color:#263247">
          <h2 style="color:#536de0">Hello ${safeName},</h2>
          <p>Thank you for contacting ALLDMARKETING.</p>
          <p>Our team has responded to your inquiry:</p>
          <div style="padding:18px;background:#f4f6fc;border-radius:8px;white-space:pre-wrap">
            ${safeMessage}
          </div>
          <p>Regards,<br/>ALLDMARKETING Team</p>
        </div>
      `,
    });

    inquiry.replies.push({
      message: message.trim(),
      sentBy: req.user?.id || "Admin",
    });

    await inquiry.save();

    return res.status(200).json({
      success: true,
      message: "Reply sent successfully",
      inquiry,
    });
  } catch (error) {
    console.error("Reply Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send reply",
    });
  }
};

exports.sendInquiryReply = sendInquiryReply;
