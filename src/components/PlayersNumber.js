import { View, Text, StyleSheet, Pressable } from "react-native";

export default function PlayersNumber({
  players,
  selected,
  setSelected,
  addPlayer,
  removePlayer,
}) {
  return (
    <View style={styles.tabs}>
      {players.map((p, i) => (
        <Pressable
          key={i}
          onPress={() => setSelected(i)}
          style={[styles.tab, i === selected && styles.tabActive]}
        >
          <Text
            style={[styles.tabText, i === selected && styles.tabTextActive]}
          >
            {p.name}
          </Text>
        </Pressable>
      ))}
      <Pressable onPress={addPlayer} style={[styles.tab, styles.addTab]}>
        <Text style={styles.addText}>+</Text>
      </Pressable>
      <Pressable onPress={removePlayer} style={[styles.tab, styles.removeTab]}>
        <Text style={styles.addText}>−</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    padding: 8,
  },
  tab: {
    backgroundColor: "#E6F2EA",
    borderColor: "#D4A72C",
    borderWidth: 2,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  tabActive: {
    backgroundColor: "#1F5A40",
  },
  tabText: {
    color: "#1F5A40",
    fontWeight: "bold",
  },
  tabTextActive: {
    color: "#F7E08A",
  },
  addTab: {
    backgroundColor: "#D4A72C",
    borderColor: "#D4A72C",
    minWidth: 44,
    alignItems: "center",
  },
  addText: {
    color: "#1F5A40",
    fontSize: 18,
    fontWeight: "bold",
  },
  removeTab: {
    backgroundColor: "#E6F2EA",
    borderColor: "#1F5A40",
    minWidth: 44,
    alignItems: "center",
  },
});
