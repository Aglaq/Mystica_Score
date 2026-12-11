import { View, Text, StyleSheet } from "react-native";
import { FACTIONS } from "../utils/factions";

export default function Winner({ results }) {
  const winner = results[0];
  const factionLabel =
    FACTIONS.find((f) => f.id === winner.faction)?.label ?? "No faction";

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{winner.name} is the winner</Text>
      <Text style={styles.detail}>
        Playing as {factionLabel} with {winner.total} VP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  name: {
    color: "#1F5A40",
    fontSize: 22,
    fontWeight: "bold",
  },
  detail: {
    color: "#1F5A40",
    fontSize: 16,
  },
});
