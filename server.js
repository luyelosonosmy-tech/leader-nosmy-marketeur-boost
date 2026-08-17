const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// ================================
// LEADER NOSMY LE MARKETEUR BOOST
// ================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fichiers du site
app.use(express.static(path.join(__dirname, "public")));

// Page principale
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Vérification du serveur
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "LEADER NOSMY LE MARKETEUR BOOST fonctionne.",
    status: "online"
  });
});

// Services — temporaire
app.get("/api/services", (req, res) => {
  res.json({
    success: true,
    services: []
  });
});

// Commande — temporaire
app.post("/api/orders", (req, res) => {
  res.json({
    success: false,
    message: "Le système de commande sera activé dans une prochaine étape."
  });
});

// Démarrage
app.listen(PORT, () => {
  console.log(
    `LEADER NOSMY LE MARKETEUR BOOST est lancé sur le port ${PORT}`
  );
});
