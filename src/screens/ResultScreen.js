import { View, Pressable, Text, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen({ onEdit, onNewGame }) {
  return (
    <ScrollView contentContainerStyle={{ gap: 20, padding: 16 }}>
      {/* <Section></Section> */}
      <View style={styles.container}>
        <Pressable
          onPress={onEdit}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>BACK</Text>
        </Pressable>
        <Pressable
          onPress={onNewGame}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>HOME</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#a2ceb3ff",
    alignItems: "center",
    justifyContent: "center",
  },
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
  text: {
    color: "#1F5A40",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 120,
  },
});
