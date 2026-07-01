const express = require("express");
const cors = require("cors");

const lettersRouter = require("./routes/letters");
const numbersRouter = require("./routes/numbers");
const quizRouter = require("./routes/quiz");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "LittleLearn API 🎓",
    version: "1.0.0",
    endpoints: {
      letters: "/api/letters",
      letterById: "/api/letters/:id",
      numbers: "/api/numbers",
      numberById: "/api/numbers/:id",
      quiz: "/api/quiz?type=letter|number&mode=identify|emoji",
    },
  });
});

app.use("/api/letters", lettersRouter);
app.use("/api/numbers", numbersRouter);
app.use("/api/quiz", quizRouter);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ LittleLearn API running on http://localhost:${PORT}`);
});
