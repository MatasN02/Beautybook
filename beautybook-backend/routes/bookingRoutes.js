
const express = require("express");
const router = express.Router();

const {
  createBooking,
  cancelBooking
} = require("../controllers/bookingController");

router.post("/", createBooking);
router.put("/:id/cancel", cancelBooking);

module.exports = router;
