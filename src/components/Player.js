import { View, Text, StyleSheet, TextInput } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { FACTIONS } from "../utils/factions.js";

export default function Player({ player, updatePlayer }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.elementName}>Name</Text>
        <TextInput
          value={player.name}
          onChangeText={(text) => updatePlayer({ name: text })}
          style={styles.input}
        />
      </View>
      <View>
        <Text style={styles.elementName}>Faction</Text>
        <Picker
          selectedValue={player.faction}
          onValueChange={(v) => updatePlayer({ faction: v })}
        >
          <Picker.Item label="Choose faction…" value="" />
          {FACTIONS.map((f) => (
            <Picker.Item key={f.id} label={f.label} value={f.id} />
          ))}
        </Picker>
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
});
