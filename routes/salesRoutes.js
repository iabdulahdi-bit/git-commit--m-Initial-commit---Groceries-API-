const express = require("express");
const Sale = require("./models/Sale");

const router = express.Router();

router.post("/", async (req, res) => {
  const sale = await Sale.create(req.body);
  res.status(201).json(sale);
});

module.exports = router