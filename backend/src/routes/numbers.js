const express = require("express");
const router = express.Router();
const numbers = require("../data/numbers");

router.get("/", (req, res) => {
  res.json({ success: true, data: numbers, total: numbers.length });
});

router.get("/:id", (req, res) => {
  const num = numbers.find((n) => n.id === req.params.id);
  if (!num) return res.status(404).json({ success: false, error: "Number not found" });
  res.json({ success: true, data: num });
});

module.exports = router;
