import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { calculateFinalScores } from "../utils/calculateScore";
import Section from "../components/Section";
import Winner from "../components/Winner";

export default function ResultScreen({ players, onEdit, onNewGame }) {
  const results = calculateFinalScores(players);

  return (
    <ScrollView contentContainerStyle={{ gap: 20, padding: 16 }}>
      <Section title="WINNER!">
        <Winner results={results}></Winner>
      </Section>

      <Section title="Final scores">
        {results.map((p) => (
          <Text key={p.name} style={styles.row}>
            {p.name}: {p.total} VP
          </Text>
        ))}
      </Section>

      <Pressable onPress={onEdit} style={styles.button}>
        <Text style={styles.buttonText}>EDIT</Text>
      </Pressable>
      <Pressable onPress={onNewGame} style={styles.button}>
        <Text style={styles.buttonText}>NEW GAME</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { color: "#1F5A40", fontSize: 16 },
  button: {
    backgroundColor: "#1F5A40",
    borderColor: "#D4A72C",
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: { color: "#F7E08A", fontWeight: "bold", letterSpacing: 4 },
});
