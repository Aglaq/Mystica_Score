import { View, Text, StyleSheet } from "react-native";
import { FACTIONS } from "../utils/factions";

export default function Winner({ results }) {
  const topTotal = results[0].total;
  const winners = results.filter((p) => p.total === topTotal);
  const isTie = winners.length > 1;
  const factionLabel =
    FACTIONS.find((f) => f.id === winner.faction)?.label ?? "No faction";

  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {isTie ? "Tie for first place!" : `${winners[0].name} is the winner`}
      </Text>
      {winners.map((p, i) => {
        const factionLabel =
          FACTIONS.find((f) => f.id === p.faction)?.label ?? "No faction";
        return (
          <Text key={i} style={styles.detail}>
            {isTie ? `${p.name} – ` : ""}
            {factionLabel} with {p.total} VP
          </Text>
        );
      })}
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
