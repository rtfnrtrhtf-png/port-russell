const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// LIST
router.get("/", async (req, res) => {
  const reservations = await Reservation.find();
  res.render("reservations/list", { reservations });
});

// DETAILS
router.get("/:id", async (req, res) => {
  const reservation = await Reservation.findById(req.params.id);
  res.render("reservations/detail", { reservation });
});

// CREATE form
router.get("/new", (req, res) => {
  res.render("reservations/new");
});

// CREATE
router.post("/", async (req, res) => {
  await Reservation.create(req.body);
  res.redirect("/reservations");
});

// UPDATE form
router.get("/:id/edit", async (req, res) => {
  const reservation = await Reservation.findById(req.params.id);
  res.render("reservations/edit", { reservation });
});

// UPDATE
router.put("/:id", async (req, res) => {
  await Reservation.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/reservations");
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Reservation.findByIdAndDelete(req.params.id);
  res.redirect("/reservations");
});

module.exports = router;
