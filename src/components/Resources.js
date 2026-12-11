import { View, Text, StyleSheet, TextInput } from "react-native";

export default function Resources({ player, updateResource }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.elementName}>Coins</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.resources["coins"])}
          onChangeText={(text) => updateResource("coins", text)}
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Workers</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.resources["workers"])}
          onChangeText={(text) => updateResource("workers", text)}
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Priests</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.resources["priests"])}
          onChangeText={(text) => updateResource("priests", text)}
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Mana in Bowl II</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.resources["manaBowl2"])}
          onChangeText={(text) => updateResource("manaBowl2", text)}
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Mana in Bowl III</Text>
        <TextInput
          keyboardType="number-pad"
          value={String(player.resources["manaBowl3"])}
          onChangeText={(text) => updateResource("manaBowl3", text)}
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
