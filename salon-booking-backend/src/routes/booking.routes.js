const express = require("express");

const {
  createBooking,
  getMyBookings,
} = require("../controllers/booking.controller");

const authenticate = require("../middlewares/auth.middleware");
const customerOnly = require("../middlewares/customer.middleware");

const router = express.Router();

router.post(
  "/",
  authenticate,
  customerOnly,
  createBooking
);

router.get(
  "/my",
  authenticate,
  customerOnly,
  getMyBookings
);

module.exports = router;