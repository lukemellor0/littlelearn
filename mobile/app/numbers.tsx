import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getNumbers, type NumberItem } from "../lib/api";

export default function NumbersScreen() {
  const [numbers, setNumbers] = useState<NumberItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<NumberItem | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getNumbers()
      .then(setNumbers)
      .catch((e) => setError(e.message ?? "Failed to load numbers"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#f59e0b" />
        <Text style={styles.loadingText}>Loading numbers...</Text>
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
        data={numbers}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: item.color }]} onPress={() => setSelected(item)} activeOpacity={0.8}>
            <Text style={styles.cardNumber}>{item.number}</Text>
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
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
              <Text style={styles.modalNumber}>{selected.number}</Text>
              <Text style={styles.modalWord}>{selected.word}</Text>
            </View>
            <View style={styles.modalContent}>
              {selected.items.length > 0 && (
                <View style={styles.infoBox}>
                  <Text style={styles.infoLabel}>COUNT THEM!</Text>
                  <View style={styles.itemsGrid}>
                    {selected.items.map((item, index) => (
                      <Text key={`${item}-${index}`} style={styles.countItem}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
              )}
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
  card: { flex: 1, margin: 6, padding: 20, borderRadius: 24, alignItems: "center" },
  cardNumber: { fontSize: 56, fontWeight: "900", color: "#fff" },
  cardEmoji: { fontSize: 36 },
  cardWord: { fontSize: 16, fontWeight: "800", color: "rgba(255,255,255,0.9)", marginTop: 4 },
  modal: { flex: 1 },
  modalHeader: { padding: 20, paddingTop: 48 },
  closeBtn: { backgroundColor: "rgba(0,0,0,0.2)", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: "flex-start" },
  closeBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  modalHero: { alignItems: "center", paddingBottom: 24 },
  modalNumber: { fontSize: 120, fontWeight: "900", color: "#fff" },
  modalWord: { fontSize: 32, fontWeight: "900", color: "rgba(255,255,255,0.9)" },
  modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 28, minHeight: 400 },
  infoBox: { marginBottom: 20 },
  infoLabel: { fontSize: 11, fontWeight: "800", color: "#9ca3af", letterSpacing: 1.5, marginBottom: 8 },
  itemsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  countItem: { fontSize: 40 },
  factBox: { backgroundColor: "#fefce8", borderRadius: 16, padding: 16, borderWidth: 2, borderColor: "#fde68a" },
  factLabel: { fontSize: 13, fontWeight: "800", color: "#d97706", marginBottom: 4 },
  factText: { fontSize: 15, color: "#374151", fontWeight: "600" },
});
