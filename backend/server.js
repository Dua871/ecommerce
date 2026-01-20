const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API e-commerce fonctionne");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Serveur lancé sur le port " + PORT);
});
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();
app.use("/api/products", require("./routes/productRoutes"));


