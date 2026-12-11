import { canCalculate } from "../utils/calculateScore";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function RowBar({ players, onCalculate }) {
  const ready = canCalculate(players);

  return (
    <View style={styles.doneRow}>
      {!ready && (
        <Text style={styles.littleRedLetters}>
          You need to have at least two players with chosen faction!
        </Text>
      )}
      <Pressable
        onPress={onCalculate}
        disabled={!ready}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          !ready && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>DONE</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#1F5A40",
    borderColor: "#D4A72C",
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 48,
    alignItems: "center",
    shadowColor: "#D4A72C",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  buttonPressed: {
    backgroundColor: "#174732",
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: "#F7E08A",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 4,
  },
  doneRow: {
    alignItems: "center",
    paddingTop: 8,
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  littleRedLetters: {
    color: "red",
    fontSize: 12,
    textAlign: "center",
  },
});
