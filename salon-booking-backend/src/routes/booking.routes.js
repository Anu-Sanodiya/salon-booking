const express = require("express");

const {
  createBooking,
  getMyBookings,
  cancelBooking,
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

router.patch(
  "/:id/cancel",
  authenticate,
  customerOnly,
  cancelBooking
);

module.exports = router;