const {
  SupportMessage,
} = require("../models/model");


// ---------------------------------------------
// CUSTOMER SEND MESSAGE
// ---------------------------------------------

const sendCustomerMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const supportMessage =
      await SupportMessage.create({
        customerId: req.user.id,

        senderType: "CUSTOMER",

        message: message.trim(),

        isRead: false,
      });

    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: supportMessage,
    });

  } catch (error) {
    console.error(
      "Send customer support message error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to send message",
    });
  }
};


// ---------------------------------------------
// CUSTOMER GET OWN MESSAGES
// ---------------------------------------------

const getCustomerMessages = async (req, res) => {
  try {
    const messages = await SupportMessage.find()
  .populate(
    "customerId",
    "name email phone"
  )
  .sort({
    createdAt: 1,
  })

    return res.status(200).json({
      success: true,
      data: messages,
    });

  } catch (error) {
    console.error(
      "Get customer support messages error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
    });
  }
};


// ---------------------------------------------
// ADMIN GET ALL MESSAGES
// ---------------------------------------------

const getAllSupportMessages = async (req, res) => {
  try {
    const messages =
      await SupportMessage.find()
        .populate(
          "customerId",
          "name email phone"
        )
        .sort({
          createdAt: 1,
        });

    return res.status(200).json({
      success: true,
      data: messages,
    });

  } catch (error) {
    console.error(
      "Get all support messages error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch support messages",
    });
  }
};


// ---------------------------------------------
// ADMIN REPLY
// ---------------------------------------------

const sendAdminReply = async (req, res) => {
  try {
    const {
      customerId,
      message,
    } = req.body;

    if (!customerId || !message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message:
          "Customer ID and message are required",
      });
    }

    const supportMessage =
      await SupportMessage.create({
        customerId,

        senderType: "ADMIN",

        message: message.trim(),

        isRead: false,
      });

    return res.status(201).json({
      success: true,
      message: "Reply sent successfully",
      data: supportMessage,
    });

  } catch (error) {
    console.error(
      "Admin support reply error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to send reply",
    });
  }
};


module.exports = {
  sendCustomerMessage,
  getCustomerMessages,
  getAllSupportMessages,
  sendAdminReply,
};