import React, { useState } from "react";
import Square from "./Square";

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function Board({ playerX, playerO }) {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [showModal, setShowModal] = useState(false);

  const currentSymbol = isXTurn ? "X" : "O";
  const currentPlayer = isXTurn ? playerX : playerO;

  const checkWinner = (updatedSquares) => {
    for (let combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;
      if (
        updatedSquares[a] &&
        updatedSquares[a] === updatedSquares[b] &&
        updatedSquares[a] === updatedSquares[c]
      ) {
        setWinner(updatedSquares[a]);
        setWinningLine(combo);
        setScores((prev) => ({
          ...prev,
          [updatedSquares[a]]: prev[updatedSquares[a]] + 1,
        }));
        return;
      }
    }

    if (updatedSquares.every((square) => square !== null)) {
      setWinner("Draw");
    }
  };

  const handleClick = (index) => {
    if (squares[index] || winner) return;

    const updatedSquares = squares.slice();
    updatedSquares[index] = currentSymbol;
    setSquares(updatedSquares);
    checkWinner(updatedSquares);
    setIsXTurn(!isXTurn);
  };

  const handleReset = () => {
    setShowModal(true);
  };

  const handlePlayerSelect = (symbol) => {
    setSquares(Array(9).fill(null));
    setIsXTurn(symbol === "X");
    setWinner(null);
    setWinningLine([]);
    setShowModal(false);
  };

  return (
    <div className="relative flex flex-col items-center w-full max-w-lg rounded-xl px-4 py-6 bg-purple-200 shadow-2xl transition-all duration-300">
      {/* Blur Overlay if modal is open */}
      {showModal && (
        <div className="absolute inset-0 z-10 backdrop-blur-sm bg-black/0 rounded-xl" />
      )}

      {/* Game Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-800 text-center mb-4">
        Tic Tac Toe
      </h1>

      {/* Players & Scores */}
      <div className="flex justify-between w-full text-base sm:text-lg font-medium mb-4">
        <div className="flex flex-col items-center w-1/2 text-2xl">
          <span>{playerX} (X)</span>
          <span className="text-green-600 text-xl font-semibold">
            Score: {scores.X}
          </span>
        </div>
        <div className="flex flex-col items-center w-1/2 text-2xl">
          <span>{playerO} (O)</span>
          <span className="text-green-600 text-xl font-semibold">
            Score: {scores.O}
          </span>
        </div>
      </div>

      {/* Current Turn / Winner */}
      <div className="text-lg sm:text-xl font-semibold mb-4 text-center ">
        {winner ? (
          winner === "Draw" ? (
            "🤝 It's a Draw!"
          ) : (
            `🎉 ${winner === "X" ? playerX : playerO} Wins!`
          )
        ) : (
          <>
            Turn:{" "}
            <span className="font-bold text-purple-500">
              {currentPlayer} ({currentSymbol})
            </span>
          </>
        )}
      </div>

      {/* Game Grid */}
      <div
        className={`grid grid-cols-3 gap-2 sm:gap-4 ${
          showModal ? "pointer-events-none opacity-50" : ""
        }`}
        style={{ width: "100%", maxWidth: "360px" }}
      >
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => handleClick(index)}
            isWinning={winningLine.includes(index)}
          />
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="mt-6 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 text-sm sm:text-base z-10"
      >
        Restart Game
      </button>

      {/* Modal to choose who starts */}
      {showModal && (
        <div className="absolute z-20 inset-0 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full text-center">
            <h2 className="text-xl font-semibold mb-4">Who should start first?</h2>
            <div className="flex justify-around">
              <button
                onClick={() => handlePlayerSelect("X")}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                {playerX} (X)
              </button>
              <button
                onClick={() => handlePlayerSelect("O")}
                className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                {playerO} (O)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
