import { useState } from "react";
import "./App.css";
import Board from "./components/Board";
import ModeConfiguration from "./components/ModeConfiguration";
import LevelConfiguration from "./components/LevelConfiguration";
import Btn from "./components/Btn";
import { FaHome } from "react-icons/fa";

const App = () => {
  const [mode, setMode] = useState(undefined);
  const [level, setLevel] = useState(undefined);
  const handleReset = () => {
    setMode(undefined);
    setLevel(undefined);
  };
  const handleConfigMode = (value) => setMode(value);
  const handleConfigLevel = (value) => setLevel(value);
  const handleBackToMenu = () => setMode(undefined);
  return (
    <div className="container">
      {(!mode || (mode === "single" && !level)) && (
        <h1 className="title">Tic Tac Toe</h1>
      )}
      {!mode && <ModeConfiguration onConfig={handleConfigMode} />}
      {mode === "single" && !level && (
        <LevelConfiguration
          onConfig={handleConfigLevel}
          onBack={handleBackToMenu}
        />
      )}
      {(mode === "multi" || level) && (
        <div className="main-game">
          <Board options={{ mode: mode, level: level }}>
            <Btn
              className="second-btn"
              value={"Start Menu"}
              onClick={handleReset}
              icon={<FaHome />}
            />
          </Board>
        </div>
      )}
    </div>
  );
};

export default App;
