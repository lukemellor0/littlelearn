"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { getQuiz, type QuizQuestion } from "@/lib/api";

type AnswerState = "unanswered" | "correct" | "wrong";

export default function QuizPage() {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const loadQuestion = useCallback(async () => {
    setLoading(true);
    setSelected(null);
    setAnswerState("unanswered");
    try {
      const nextQuestion = await getQuiz();
      setQuestion(nextQuestion);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAnswer = (optionId: string) => {
    if (answerState !== "unanswered") {
      return;
    }

    setSelected(optionId);
    const isCorrect = optionId === question?.correctAnswer;
    setAnswerState(isCorrect ? "correct" : "wrong");
    setScore((current) => ({
      correct: current.correct + (isCorrect ? 1 : 0),
      total: current.total + 1,
    }));
  };

  const getButtonStyle = (optionId: string) => {
    if (answerState === "unanswered") {
      return "bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-400 hover:bg-purple-50";
    }

    if (optionId === question?.correctAnswer) {
      return "bg-green-500 border-2 border-green-600 text-white";
    }

    if (optionId === selected) {
      return "bg-red-400 border-2 border-red-500 text-white";
    }

    return "bg-white border-2 border-gray-200 text-gray-400 opacity-50";
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="font-bold text-white hover:opacity-75">
            ← Home
          </Link>
          <div className="rounded-full bg-white/20 px-4 py-2 font-black text-white">
            ⭐ {score.correct}/{score.total}
          </div>
        </div>

        {!question && !loading && (
          <div className="rounded-3xl bg-white p-10 text-center shadow-2xl">
            <div className="mb-6 text-8xl">🧠</div>
            <h2 className="mb-3 text-3xl font-black text-purple-600">Quiz Time!</h2>
            <p className="mb-8 font-semibold text-gray-500">Test your letters and numbers knowledge!</p>
            <button
              onClick={loadQuestion}
              className="rounded-2xl bg-purple-600 px-10 py-4 text-xl font-black text-white shadow-lg transition-colors hover:bg-purple-700"
            >
              Start Quiz! 🚀
            </button>
          </div>
        )}

        {loading && (
          <div className="rounded-3xl bg-white p-10 text-center shadow-2xl">
            <div className="text-6xl animate-bounce">⏳</div>
            <p className="mt-4 text-xl font-bold text-gray-500">Loading question...</p>
          </div>
        )}

        {question && !loading && (
          <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-8 text-center">
              {question.emoji && <div className="mb-2 text-7xl">{question.emoji}</div>}
              {question.items && question.items.length > 0 && (
                <div className="mb-3 flex flex-wrap justify-center gap-2 text-5xl">
                  {question.items.map((item, index) => (
                    <span key={`${item}-${index}`}>{item}</span>
                  ))}
                </div>
              )}
              <p className="text-xl font-black text-white">{question.question}</p>
              {question.hint && <p className="mt-1 font-semibold text-purple-200">Hint: starts with this word — {question.hint}</p>}
            </div>

            <div className="grid grid-cols-1 gap-3 p-6">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(option.id)}
                  className={`w-full rounded-2xl px-6 py-4 text-xl font-black transition-all duration-200 hover:scale-[1.02] ${getButtonStyle(option.id)}`}
                >
                  {option.id === question.correctAnswer && answerState !== "unanswered" ? "✅ " : ""}
                  {option.id === selected && option.id !== question.correctAnswer ? "❌ " : ""}
                  {option.label}
                </button>
              ))}
            </div>

            {answerState !== "unanswered" && (
              <div className="px-6 pb-6">
                <div className={`mb-4 rounded-2xl p-4 text-center text-lg font-bold ${answerState === "correct" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {answerState === "correct" ? "🎉 Amazing! You got it right!" : `😅 Not quite! The answer was ${question.correctAnswer}`}
                </div>
                <button
                  onClick={loadQuestion}
                  className="w-full rounded-2xl bg-purple-600 py-4 text-xl font-black text-white transition-colors hover:bg-purple-700"
                >
                  Next Question →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
