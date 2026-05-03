
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcrypt");
const path = require("path");
const methodOverride = require("method-override");
require("dotenv").config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

app.use(
  session({
    secret: "superSecretKey",
    resave: false,
    saveUninitialized: false,
  })
);


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => console.log("Erreur MongoDB :", err));


function requireLogin(req, res, next) {
  if (!req.session.user) return res.redirect("/");
  next();
}

app.get("/", (req, res) => {
  res.render("home", { error: null });
});


app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const User = require("./models/User");
  const user = await User.findOne({ email });

  if (!user) return res.render("home", { error: "Utilisateur introuvable" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.render("home", { error: "Mot de passe incorrect" });

  req.session.user = user;
  res.redirect("/dashboard");
});


app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});


app.get("/dashboard", requireLogin, async (req, res) => {
  const Reservation = require("./models/Reservation");
  const reservations = await Reservation.find();

  res.render("dashboard", {
    user: req.session.user,
    date: new Date().toLocaleDateString("fr-FR"),
    reservations,
  });
});

// -------------------------------
// ROUTES CRUD (à activer après création)
// -------------------------------
// app.use("/catways", require("./routes/catways"));
// app.use("/users", require("./routes/users"));
// app.use("/catways", require("./routes/reservations")); // sous-ressource

// -------------------------------
// LANCEMENT SERVEUR
// -------------------------------
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});