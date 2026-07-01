import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getLetters, type Letter } from "../lib/api";

export default function LettersScreen() {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Letter | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getLetters()
      .then(setLetters)
      .catch((e) => setError(e.message ?? "Failed to load letters"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#f59e0b" />
        <Text style={styles.loadingText}>Loading letters...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>⚠️ {error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={load}>
          <Text style={styles.retryBtnText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={letters}
        numColumns={4}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: item.color }]} onPress={() => setSelected(item)} activeOpacity={0.8}>
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <Text style={styles.cardLetter}>{item.letter}</Text>
            <Text style={styles.cardWord}>{item.word}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal visible={!!selected} animationType="slide" presentationStyle="pageSheet">
        {selected && (
          <ScrollView style={[styles.modal, { backgroundColor: selected.color }]}> 
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>✕ Close</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalHero}>
              <Text style={styles.heroEmoji}>{selected.emoji}</Text>
              <Text style={styles.modalLetter}>{selected.letter}</Text>
              <Text style={styles.modalPhonetic}>/{selected.phonetic}/</Text>
            </View>
            <View style={styles.modalContent}>
              <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>SOUNDS LIKE</Text>
                <Text style={styles.infoValue}>{selected.sound}</Text>
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>EXAMPLE WORD</Text>
                <Text style={[styles.infoValue, { color: selected.color, fontSize: 28 }]}>
                  {selected.emoji} {selected.word}
                </Text>
              </View>
              <View style={styles.factBox}>
                <Text style={styles.factLabel}>⭐ Fun Fact</Text>
                <Text style={styles.factText}>{selected.funFact}</Text>
              </View>
            </View>
          </ScrollView>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#3b0764" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#3b0764" },
  loadingText: { color: "#c4b5fd", marginTop: 12, fontSize: 16, fontWeight: "600" },
  errorText: { color: "#fca5a5", fontSize: 16, fontWeight: "600", textAlign: "center", marginHorizontal: 24 },
  retryBtn: { marginTop: 16, backgroundColor: "#f59e0b", paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20 },
  retryBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  grid: { padding: 12 },
  card: { flex: 1, margin: 4, padding: 12, borderRadius: 16, alignItems: "center", minWidth: 70 },
  cardEmoji: { fontSize: 24 },
  cardLetter: { fontSize: 22, fontWeight: "900", color: "#fff" },
  cardWord: { fontSize: 10, color: "rgba(255,255,255,0.85)", fontWeight: "600" },
  modal: { flex: 1 },
  modalHeader: { padding: 20, paddingTop: 48 },
  closeBtn: { backgroundColor: "rgba(0,0,0,0.2)", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: "flex-start" },
  closeBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  modalHero: { alignItems: "center", paddingVertical: 24 },
  heroEmoji: { fontSize: 80 },
  modalLetter: { fontSize: 100, fontWeight: "900", color: "#fff" },
  modalPhonetic: { fontSize: 28, color: "rgba(255,255,255,0.9)", fontWeight: "700" },
  modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 28, minHeight: 400 },
  infoBox: { marginBottom: 20 },
  infoLabel: { fontSize: 11, fontWeight: "800", color: "#9ca3af", letterSpacing: 1.5, marginBottom: 4 },
  infoValue: { fontSize: 20, fontWeight: "700", color: "#1f2937" },
  factBox: { backgroundColor: "#fefce8", borderRadius: 16, padding: 16, borderWidth: 2, borderColor: "#fde68a" },
  factLabel: { fontSize: 13, fontWeight: "800", color: "#d97706", marginBottom: 4 },
  factText: { fontSize: 15, color: "#374151", fontWeight: "600" },
});
