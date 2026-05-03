const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");

// LIST
router.get("/", async (req, res) => {
  const users = await User.find();
  res.render("users/list", { users });
});

// DETAILS
router.get("/:email", async (req, res) => {
  const user = await User.findOne({ email: req.params.email });
  res.render("users/detail", { user });
});

// CREATE form
router.get("/new", (req, res) => {
  res.render("users/new");
});

// CREATE
router.post("/", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  await User.create({ ...req.body, password: hashed });
  res.redirect("/users");
});

// UPDATE form
router.get("/:email/edit", async (req, res) => {
  const user = await User.findOne({ email: req.params.email });
  res.render("users/edit", { user });
});

// UPDATE
router.put("/:email", async (req, res) => {
  await User.updateOne({ email: req.params.email }, req.body);
  res.redirect("/users");
});

// DELETE
router.delete("/:email", async (req, res) => {
  await User.deleteOne({ email: req.params.email });
  res.redirect("/users");
});

module.exports = router;
