import { useState } from "react";
import { View, Text, Pressable, Modal, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function CompactPicker({ label, value, items, onChange }) {
  const [open, setOpen] = useState(false);
  const current = items.find((i) => i.value === value);

  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={styles.button}>
        <Text style={styles.buttonText}>{current?.label ?? "—"}</Text>
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.card}>
            <Text style={styles.title}>{label}</Text>
            <Picker selectedValue={value} onValueChange={onChange}>
              {items.map((i) => (
                <Picker.Item key={i.value} label={i.label} value={i.value} />
              ))}
            </Picker>
            <Pressable onPress={() => setOpen(false)} style={styles.done}>
              <Text style={styles.doneText}>DONE</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D4A72C",
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  buttonText: {
    color: "#1F5A40",
    fontWeight: "bold",
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  card: {
    width: 260,
    backgroundColor: "#E6F2EA",
    borderColor: "#D4A72C",
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
  },
  title: {
    color: "#1F5A40",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    textTransform: "capitalize",
  },
  done: {
    backgroundColor: "#1F5A40",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 8,
  },
  doneText: {
    color: "#F7E08A",
    fontWeight: "bold",
    letterSpacing: 4,
  },
});
