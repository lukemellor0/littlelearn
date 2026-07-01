import { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getQuiz, type QuizQuestion } from "../lib/api";

type AnswerState = "unanswered" | "correct" | "wrong";

export default function QuizScreen() {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const loadQuestion = useCallback(async () => {
    setLoading(true);
    setSelected(null);
    setAnswerState("unanswered");
    setError(null);
    try {
      const nextQuestion = await getQuiz();
      setQuestion(nextQuestion);
    } catch (e: any) {
      setError(e.message ?? "Failed to load question");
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
    setScore((current) => ({ correct: current.correct + (isCorrect ? 1 : 0), total: current.total + 1 }));
  };

  const getOptionStyle = (optionId: string) => {
    if (answerState === "unanswered") return styles.optionDefault;
    if (optionId === question?.correctAnswer) return styles.optionCorrect;
    if (optionId === selected) return styles.optionWrong;
    return styles.optionDisabled;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.scoreBar}>
        <Text style={styles.scoreText}>⭐ {score.correct} / {score.total}</Text>
      </View>

      {!question && !loading && !error && (
        <View style={styles.startCard}>
          <Text style={styles.startEmoji}>🧠</Text>
          <Text style={styles.startTitle}>Quiz Time!</Text>
          <Text style={styles.startSubtitle}>Test your letters and numbers knowledge!</Text>
          <TouchableOpacity style={styles.startButton} onPress={loadQuestion} activeOpacity={0.8}>
            <Text style={styles.startButtonText}>Start Quiz! 🚀</Text>
          </TouchableOpacity>
        </View>
      )}

      {error && (
        <View style={styles.startCard}>
          <Text style={[styles.startEmoji]}>⚠️</Text>
          <Text style={styles.startSubtitle}>{error}</Text>
          <TouchableOpacity style={styles.startButton} onPress={loadQuestion} activeOpacity={0.8}>
            <Text style={styles.startButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && (
        <View style={styles.startCard}>
          <ActivityIndicator size="large" color="#7c3aed" />
          <Text style={[styles.startSubtitle, { marginTop: 16 }]}>Loading question...</Text>
        </View>
      )}

      {question && !loading && (
        <View style={styles.questionCard}>
          <View style={styles.questionHeader}>
            {question.emoji && <Text style={styles.questionEmoji}>{question.emoji}</Text>}
            {question.items && question.items.length > 0 && (
              <View style={styles.itemsRow}>
                {question.items.map((item, index) => (
                  <Text key={`${item}-${index}`} style={styles.questionItem}>
                    {item}
                  </Text>
                ))}
              </View>
            )}
            <Text style={styles.questionText}>{question.question}</Text>
            {question.hint && <Text style={styles.hintText}>Hint: {question.hint}</Text>}
          </View>

          <View style={styles.options}>
            {question.options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[styles.option, getOptionStyle(option.id)]}
                onPress={() => handleAnswer(option.id)}
                activeOpacity={0.8}
                disabled={answerState !== "unanswered"}
              >
                <Text style={[styles.optionText, answerState !== "unanswered" && option.id !== selected && option.id !== question.correctAnswer && { opacity: 0.5 }]}>
                  {option.id === question.correctAnswer && answerState !== "unanswered" ? "✅ " : ""}
                  {option.id === selected && option.id !== question.correctAnswer ? "❌ " : ""}
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {answerState !== "unanswered" && (
            <View style={styles.feedback}>
              <View style={[styles.feedbackBanner, answerState === "correct" ? styles.feedbackCorrect : styles.feedbackWrong]}>
                <Text style={styles.feedbackText}>
                  {answerState === "correct" ? "🎉 Amazing! You got it right!" : `😅 Not quite! The answer was ${question.correctAnswer}`}
                </Text>
              </View>
              <TouchableOpacity style={styles.nextButton} onPress={loadQuestion} activeOpacity={0.8}>
                <Text style={styles.nextButtonText}>Next Question →</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#3b0764" },
  content: { padding: 20, paddingBottom: 40 },
  scoreBar: { flexDirection: "row", justifyContent: "flex-end", marginBottom: 16 },
  scoreText: { backgroundColor: "rgba(255,255,255,0.2)", color: "#fff", fontWeight: "900", fontSize: 18, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  startCard: { backgroundColor: "#fff", borderRadius: 28, padding: 40, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 12 },
  startEmoji: { fontSize: 80 },
  startTitle: { fontSize: 32, fontWeight: "900", color: "#7c3aed", marginTop: 12 },
  startSubtitle: { fontSize: 16, color: "#6b7280", fontWeight: "600", textAlign: "center", marginTop: 8 },
  startButton: { backgroundColor: "#7c3aed", paddingHorizontal: 36, paddingVertical: 16, borderRadius: 20, marginTop: 24 },
  startButtonText: { color: "#fff", fontWeight: "900", fontSize: 20 },
  questionCard: { backgroundColor: "#fff", borderRadius: 28, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 12 },
  questionHeader: { backgroundColor: "#7c3aed", padding: 24, alignItems: "center" },
  questionEmoji: { fontSize: 72 },
  itemsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 4, marginBottom: 8 },
  questionItem: { fontSize: 44 },
  questionText: { fontSize: 20, fontWeight: "900", color: "#fff", textAlign: "center", marginTop: 8 },
  hintText: { fontSize: 14, color: "#c4b5fd", fontWeight: "600", marginTop: 4 },
  options: { padding: 20, gap: 12 },
  option: { padding: 18, borderRadius: 20, borderWidth: 2, alignItems: "center" },
  optionDefault: { backgroundColor: "#fff", borderColor: "#e5e7eb" },
  optionCorrect: { backgroundColor: "#22c55e", borderColor: "#16a34a" },
  optionWrong: { backgroundColor: "#f87171", borderColor: "#ef4444" },
  optionDisabled: { backgroundColor: "#f9fafb", borderColor: "#e5e7eb" },
  optionText: { fontSize: 20, fontWeight: "900", color: "#1f2937" },
  feedback: { padding: 20, paddingTop: 0 },
  feedbackBanner: { borderRadius: 16, padding: 16, marginBottom: 12 },
  feedbackCorrect: { backgroundColor: "#dcfce7" },
  feedbackWrong: { backgroundColor: "#fee2e2" },
  feedbackText: { fontWeight: "700", fontSize: 16, color: "#374151", textAlign: "center" },
  nextButton: { backgroundColor: "#7c3aed", padding: 18, borderRadius: 20, alignItems: "center" },
  nextButtonText: { color: "#fff", fontWeight: "900", fontSize: 18 },
});
