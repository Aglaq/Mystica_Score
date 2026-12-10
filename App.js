import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen from "./src/screens/HomeScreen.js";
import FormScreen from "./src/screens/FormScreen.js";
import ResultScreen from "./src/screens/ResultScreen.js";
import { emptyPlayer } from "./src/utils/players";

export default function App() {
  const [view, setView] = useState("home");
  const [players, setPlayers] = useState([emptyPlayer(1)]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#E6F2EA" }}>
        {view === "home" && <HomeScreen startForm={() => setView("form")} />}

        {view === "form" && (
          <FormScreen
            onCalculate={() => setView("results")}
            players={players}
            setPlayers={setPlayers}
          />
        )}

        {view === "results" && (
          <ResultScreen
            onEdit={() => setView("form")}
            onNewGame={() => {
              setView("home");
              setPlayers([]);
            }}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
