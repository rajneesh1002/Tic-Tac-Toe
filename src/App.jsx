import React, { useEffect, useState } from "react";
import NameForm from "./components/NameForm";
import Board from "./components/Board";

export default function App() {
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [startGame, setStartGame] = useState(false);

  const handleStartGame = (xName, oName) => {
    setPlayerX(xName);
    setPlayerO(oName);
    setStartGame(true);
  };


  return (
    <div className="min-h-screen bg-purple-100 flex items-center justify-center p-4">
      {!startGame ? (
        <NameForm onStartGame={handleStartGame} />
      ) : (
        <Board playerX={playerX} playerO={playerO} />
      )}
    </div>
  );
}
