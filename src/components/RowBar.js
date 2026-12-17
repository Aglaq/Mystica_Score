import { canCalculate } from "../utils/calculateScore";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function RowBar({
  players,
  onCalculate,
  onNextPlayer,
  nextDisabled,
}) {
  const ready = canCalculate(players);

  return (
    <View style={styles.doneRow}>
      {!ready && (
        <Text style={styles.littleRedLetters}>
          You need to have at least two players and all players need to have
          chosen faction!
        </Text>
      )}

      <Pressable
        onPress={onNextPlayer}
        disabled={nextDisabled}
        style={({ pressed }) => [
          styles.nextButton,
          pressed && styles.nextButtonPressed,
          nextDisabled && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.nextButtonText}>NEXT PLAYER</Text>
      </Pressable>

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
  nextButton: {
    backgroundColor: "#D4A72C",
    borderColor: "#D4A72C",
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  nextButtonPressed: {
    backgroundColor: "#C4961F",
  },
  nextButtonText: {
    color: "#1F5A40",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});
