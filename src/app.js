// src/app.js
const express = require("express");

const app = express();

// Middleware cơ bản
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

module.exports = app;
