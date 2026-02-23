const express = require("express");
const Procurement = require("../models/Procurement");

const router = express.Router();

router.post("/", async (req, res) => {
  const procurement = await Procurement.create(req.body);
  res.status(201).json(procurement);
});

module.exports = router;
/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login user
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: User not found
 */