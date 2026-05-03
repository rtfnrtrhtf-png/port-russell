const mongoose = require("mongoose");
const fs = require("fs");

// Models
const Catway = require("./models/Catway");
const Reservation = require("./models/Reservation");

require("dotenv").config();

async function importData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    const catwaysData = JSON.parse(fs.readFileSync("catways.json", "utf-8"));
    await Catway.deleteMany();
    await Catway.insertMany(catwaysData);
    console.log("Catways importés");

    const reservationsData = JSON.parse(fs.readFileSync("reservations.json", "utf-8"));
    await Reservation.deleteMany();
    await Reservation.insertMany(reservationsData);
    console.log("Réservations importées");

    mongoose.connection.close();
    console.log("Import terminé !");
  } catch (err) {
    console.error("Erreur :", err);
    mongoose.connection.close();
  }
}

importData();
