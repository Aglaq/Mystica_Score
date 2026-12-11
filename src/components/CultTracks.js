import { View, Text, StyleSheet } from "react-native";
import CompactPicker from "./CompactPicker";

const TRACKS = ["fire", "water", "earth", "air"];

const POSITIONS = Array.from({ length: 11 }, (_, i) => ({
  label: String(i),
  value: i,
}));

export default function CultTracks({ player, updateCult }) {
  return (
    <View style={styles.container}>
      {TRACKS.map((track) => (
        <View key={track}>
          <Text style={styles.elementName}>{track}</Text>
          <CompactPicker
            label={track}
            value={player.cults[track]}
            items={POSITIONS}
            onChange={(v) => updateCult(track, v)}
          />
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
