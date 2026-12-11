import { Image, View, Pressable, Text, StyleSheet } from "react-native";

export default function HomeScreen({ startForm }) {
  return (
    <View style={styles.container}>
      <Image
        resizeMode="contain"
        style={{
          width: 300,
          height: 100,
        }}
        source={require("../../assets/mystica-score-logo-gold.png")}
      />
      <Text style={styles.text}>
        Unofficial Terra Mystica final score calculator
      </Text>
      <Pressable
        onPress={startForm}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>START</Text>
      </Pressable>
    </View>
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
