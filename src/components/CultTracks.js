import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

const TRACKS = ["fire", "water", "earth", "air"];
const POSITIONS = Array.from({ length: 11 }, (_, i) => i);

export default function CultTracks({ player, updateCult }) {
  return (
    <View style={styles.container}>
      {TRACKS.map((track) => (
        <View key={track}>
          <Text style={styles.elementName}>{track}</Text>
          <Picker
            selectedValue={player.cults[track]}
            onValueChange={(v) => updateCult(track, v)}
          >
            {POSITIONS.map((n) => (
              <Picker.Item key={n} label={String(n)} value={n} />
            ))}
          </Picker>
        </View>
      ))}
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
