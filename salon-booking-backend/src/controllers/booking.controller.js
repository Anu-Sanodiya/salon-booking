const { Booking } = require("../models/model");

const createBooking = async (req, res) => {
  try {
    const {
      serviceId,
      serviceName,
      staffId,
      staffName,
      location,
      date,
      time,
      address,
      notes,
      amount,
    } = req.body;

    if (
      !serviceId ||
      !serviceName ||
      !staffId ||
      !staffName ||
      !location ||
      !date ||
      !time ||
      amount === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Required booking details are missing",
      });
    }

    if (location === "home" && !address) {
      return res.status(400).json({
        success: false,
        message: "Address is required for home service",
      });
    }

    // IMPORTANT:
    // Customer ID comes from JWT, not from frontend.
    const customerId = req.user.id;

    const booking = await Booking.create({
      customerId,

      serviceId,
      serviceName,

      staffId,
      staffName,

      location,
      date,
      time,

      address: address || "",
      notes: notes || "",

      amount,

      bookingStatus: "PENDING",
      paymentStatus: "PENDING",
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customerId: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("Get my bookings error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
};