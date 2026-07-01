const express = require("express");
const router = express.Router();
const letters = require("../data/letters");

router.get("/", (req, res) => {
  res.json({ success: true, data: letters, total: letters.length });
});

router.get("/:id", (req, res) => {
  const letter = letters.find((l) => l.id === req.params.id.toUpperCase());
  if (!letter) return res.status(404).json({ success: false, error: "Letter not found" });
  res.json({ success: true, data: letter });
});

module.exports = router;
