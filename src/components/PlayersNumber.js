import { View, Text, StyleSheet, Pressable } from "react-native";

export default function PlayersNumber({
  players,
  selected,
  setSelected,
  addPlayer,
  removePlayer,
}) {
  // console.log(players);
  return (
    <View style={styles.tabs}>
      {players?.map((p, i) => (
        <Pressable
          key={i}
          onPress={() => setSelected(i)}
          style={[styles.tab, i === selected && styles.tabActive]}
        >
          <Text>{p?.name}</Text>
        </Pressable>
      ))}
      <Pressable onPress={addPlayer} style={styles.tab}>
        <Text>+</Text>
      </Pressable>
      <Pressable onPress={removePlayer} style={styles.tab}>
        <Text>-</Text>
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
});
