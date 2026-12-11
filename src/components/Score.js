import { View, Text, StyleSheet, TextInput } from "react-native";

export default function Score({ player, updatePlayer }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.elementName}>Current VP</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.currentVP)}
          onChangeText={(text) =>
            updatePlayer({ currentVP: Number(text) || 0 })
          }
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Largest Connected Area</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.largestArea)}
          onChangeText={(text) =>
            updatePlayer({ largestArea: Number(text) || 0 })
          }
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  elementName: {
    color: "#1F5A40",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D4A72C",
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    color: "#1F5A40",
  },
});
