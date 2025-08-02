import React from "react";

export default function Square({ value, onClick, isWinning }) {
    const getColor = () => {
    if (value === "X") return "text-red-600";
    if (value === "O") return "text-blue-600";
    return "";
  };
  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 sm:w-24 sm:h-24 text-3xl sm:text-4xl font-bold flex items-center justify-center border-2 border-gray-400 rounded-lg shadow-xl transition-all duration-300 
        ${getColor()} 
        ${
        isWinning ? "bg-green-300 animate-bounce" : "bg-purple-100 hover:bg-purple-50"
      }`}
    >
      {value}
    </button>
  );
}
