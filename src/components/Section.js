import { View, Text, StyleSheet } from "react-native";

export default function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: "#E6F2EA",
    borderColor: "#D4A72C",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 8,
  },
  title: {
    color: "#1F5A40",
    fontSize: 16,
    fontWeight: "bold",
  },
});
