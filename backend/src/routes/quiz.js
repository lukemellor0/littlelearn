const express = require("express");
const router = express.Router();
const letters = require("../data/letters");
const numbers = require("../data/numbers");

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

router.get("/", (req, res) => {
  const type = req.query.type || (Math.random() > 0.5 ? "letter" : "number");
  const mode = req.query.mode || (Math.random() > 0.5 ? "identify" : "emoji");

  if (type === "letter") {
    const pool = shuffle(letters);
    const correct = pool[0];
    const wrong = pool.slice(1, 3);
    const options = shuffle([correct, ...wrong]);

    if (mode === "identify") {
      return res.json({
        success: true,
        data: {
          type: "letter",
          mode: "identify",
          question: `Which letter says "${correct.sound}"?`,
          emoji: correct.emoji,
          correctAnswer: correct.id,
          options: options.map((o) => ({ id: o.id, label: o.letter })),
        },
      });
    }

    return res.json({
      success: true,
      data: {
        type: "letter",
        mode: "emoji",
        question: `${correct.emoji} starts with which letter?`,
        hint: correct.word,
        correctAnswer: correct.id,
        options: options.map((o) => ({ id: o.id, label: o.letter })),
      },
    });
  }

  const pool = shuffle(numbers);
  const correct = pool[0];
  const wrong = pool.slice(1, 3);
  const options = shuffle([correct, ...wrong]);

  return res.json({
    success: true,
    data: {
      type: "number",
      mode: "identify",
      question: "How many items do you see?",
      items: correct.items,
      correctAnswer: correct.id,
      options: options.map((o) => ({ id: o.id, label: o.word })),
    },
  });
});

module.exports = router;
