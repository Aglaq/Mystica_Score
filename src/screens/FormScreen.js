import { useState } from "react";
import { emptyPlayer } from "../utils/players";
import CultTrack from "../components/CultTracks";
import Player from "../components/Player.js";
import PlayersNumber from "../components/PlayersNumber.js";
import Resources from "../components/Resources";
import Score from "../components/Score.js";
import Section from "../components/Section";
import { canCalculate } from "../utils/calculateScore";
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function FormScreen({ players, setPlayers, onCalculate }) {
  const [selected, setSelected] = useState(0);
  const player = players[selected];

  const taken = players
    .filter((_, i) => i !== selected)
    .map((p) => p.faction)
    .filter(Boolean);

  const addPlayer = () => {
    if (players.length >= 5) return;
    setPlayers([...players, emptyPlayer(players.length + 1)]);
    setSelected(players.length);
  };

  const removePlayer = () => {
    if (players.length === 1) return;

    setPlayers((players) => {
      const copy = [...players];
      copy.pop();
      return copy;
    });
    setSelected(0);
  };

  const updatePlayer = (changes) => {
    setPlayers(
      players.map((p, i) => (i === selected ? { ...p, ...changes } : p)),
    );
  };

  const updateCult = (track, value) => {
    updatePlayer({ cults: { ...player.cults, [track]: value } });
  };

  const updateResource = (resource, value) => {
    updatePlayer({
      resources: { ...player.resources, [resource]: Number(value) },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={{ gap: 20, padding: 16 }}
      >
        <Section title="Players">
          <PlayersNumber
            players={players}
            selected={selected}
            setSelected={setSelected}
            addPlayer={addPlayer}
            removePlayer={removePlayer}
          />
        </Section>
        <Section title="Player">
          <Player player={player} updatePlayer={updatePlayer} taken={taken} />
        </Section>
        <Section title="Score">
          <Score player={player} updatePlayer={updatePlayer} />
        </Section>
        <Section title="Cult tracks">
          <CultTrack player={player} updateCult={updateCult} />
        </Section>
        <Section title="Resources">
          <Resources player={player} updateResource={updateResource} />
        </Section>
        <View style={styles.doneRow}>
          <Pressable
            onPress={onCalculate}
            disabled={!canCalculate(players)}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
              !canCalculate(players) && styles.buttonDisabled,
            ]}
          >
            <Text style={styles.buttonText}>DONE</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#a2ceb3ff",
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
  doneRow: {
    alignItems: "center",
    paddingTop: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
