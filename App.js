import { useState, useEffect } from "react";
import { BackHandler } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen from "./src/screens/HomeScreen.js";
import FormScreen from "./src/screens/FormScreen.js";
import ResultScreen from "./src/screens/ResultScreen.js";
import { emptyPlayer } from "./src/utils/players";

export default function App() {
  const [view, setView] = useState("home");
  const [players, setPlayers] = useState([emptyPlayer(1), emptyPlayer(2)]);

  const onCalculate = () => setView("results");

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (view === "results") {
        setView("form");
        return true;
      }
      if (view === "form") {
        setView("home");
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [view]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#E6F2EA" }}>
        {view === "home" && <HomeScreen startForm={() => setView("form")} />}

        {view === "form" && (
          <FormScreen
            players={players}
            setPlayers={setPlayers}
            onCalculate={onCalculate}
          />
        )}

        {view === "results" && (
          <ResultScreen
            players={players}
            onEdit={() => setView("form")}
            onNewGame={() => {
              setView("home");
              setPlayers([emptyPlayer(1), emptyPlayer(2)]);
            }}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
