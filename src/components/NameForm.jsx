import React, { useState } from "react";

export default function NameForm({ onStartGame }) {
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (playerX.trim() && playerO.trim()) {
      onStartGame(playerX, playerO); // Pass both names to App
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm bg-purple-100 p-6 rounded-xl shadow-2xl space-y-4"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-800 text-center mb-4 animate-">
        Tic Tac Toe
      </h1>
      <h2 className="text-xl font-bold text-center text-purple-700">
        Enter Player Names
      </h2>
      <input
        type="text"
        placeholder="Player X Name"
        value={playerX}
        onChange={(e) => setPlayerX(e.target.value)}
        className="w-full p-3 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
        required
      />
      <input
        type="text"
        placeholder="Player O Name"
        value={playerO}
        onChange={(e) => setPlayerO(e.target.value)}
        className="w-full p-3 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
        required
      />
      <button
        type="submit"
        className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition"
      >
        Start Game
      </button>
    </form>
  );
}
