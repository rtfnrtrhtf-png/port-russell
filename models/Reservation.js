const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  catwayNumber: { type: Number, required: true },
  clientName: { type: String, required: true },
  boatName: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true }
});

module.exports = mongoose.model("Reservation", reservationSchema);
