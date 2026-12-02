const express = require("express");

const {
  sendCustomerMessage,
  getCustomerMessages,
  getAllSupportMessages,
  sendAdminReply,
} = require("../controllers/support.controller");

const authenticate =
  require("../middlewares/auth.middleware");

const customerOnly =
  require("../middlewares/customer.middleware");

const adminOnly =
  require("../middlewares/admin.middleware");

const router = express.Router();


// Customer
router.post(
  "/messages",
  authenticate,
  customerOnly,
  sendCustomerMessage
);

router.get(
  "/messages",
  authenticate,
  customerOnly,
  getCustomerMessages
);


// Admin
router.get(
  "/admin/messages",
  authenticate,
  adminOnly,
  getAllSupportMessages
);

router.post(
  "/admin/reply",
  authenticate,
  adminOnly,
  sendAdminReply
);


module.exports = router;