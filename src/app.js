const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

// rota teste
app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

module.exports = app;