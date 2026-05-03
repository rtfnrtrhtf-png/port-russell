const express = require("express");
const router = express.Router();
const Catway = require("../models/Catway");

// GET all
router.get("/", async (req, res) => {
  const catways = await Catway.find();
  res.render("catways/list", { catways });
});

// GET one
router.get("/:id", async (req, res) => {
  const catway = await Catway.findOne({ catwayNumber: req.params.id });
  res.render("catways/detail", { catway });
});

// CREATE form
router.get("/new", (req, res) => {
  res.render("catways/new");
});

// CREATE
router.post("/", async (req, res) => {
  await Catway.create(req.body);
  res.redirect("/catways");
});

// UPDATE form
router.get("/:id/edit", async (req, res) => {
  const catway = await Catway.findOne({ catwayNumber: req.params.id });
  res.render("catways/edit", { catway });
});

// UPDATE
router.put("/:id", async (req, res) => {
  await Catway.updateOne(
    { catwayNumber: req.params.id },
    { catwayState: req.body.catwayState }
  );
  res.redirect("/catways");
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Catway.deleteOne({ catwayNumber: req.params.id });
  res.redirect("/catways");
});

module.exports = router;
