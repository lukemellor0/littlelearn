import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const cards = [
    { title: "Letters", subtitle: "A–Z with phonics & fun facts", emoji: "🔤", route: "/letters", color: "#7c3aed" },
    { title: "Numbers", subtitle: "0–9 with counting & facts", emoji: "🔢", route: "/numbers", color: "#2563eb" },
    { title: "Quiz!", subtitle: "Test your knowledge!", emoji: "🧠", route: "/quiz", color: "#16a34a" },
  ] as const;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🎓</Text>
        <Text style={styles.heroTitle}>LittleLearn</Text>
        <Text style={styles.heroSubtitle}>Learn Letters & Numbers{"\n"}the fun way!</Text>
      </View>

      {cards.map((card) => (
        <TouchableOpacity
          key={card.title}
          style={[styles.card, { backgroundColor: card.color }]}
          onPress={() => router.push(card.route)}
          activeOpacity={0.85}
        >
          <Text style={styles.cardEmoji}>{card.emoji}</Text>
          <View>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#3b0764" },
  content: { padding: 20, paddingBottom: 40 },
  hero: { alignItems: "center", paddingVertical: 32 },
  heroEmoji: { fontSize: 72 },
  heroTitle: { fontSize: 42, fontWeight: "900", color: "#fff", marginTop: 8 },
  heroSubtitle: { fontSize: 18, color: "#c4b5fd", textAlign: "center", marginTop: 8, fontWeight: "600" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardEmoji: { fontSize: 48, marginRight: 16 },
  cardTitle: { fontSize: 24, fontWeight: "900", color: "#fff" },
  cardSubtitle: { fontSize: 14, color: "rgba(255,255,255,0.8)", marginTop: 2, fontWeight: "600" },
});
