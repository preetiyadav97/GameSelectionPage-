import React from "react";
import GameCard from "./GameCard";
import "./GameSelection.css";

const games = [
  { name: "Escape The Lava", type: "Solo/Team", players: "1-6", img: "/assets/c.png" },
  { name: "Find The Color", type: "Competition", players: "1-6", img: "/assets/e.png" },
  { name: "Red Light Green Light", type: "Competition", players: "1-4", img: "/assets/red.png" },
  { name: "Sharp Shooter", type: "Competition", players: "1-4", img: "/assets/sharp.jpg" },
  // Example extra games to show scroll

];

function GameSelection() {
  return (
    <div className="game-selection-container">
      <h1 className="title">Select Your Game</h1>
      <div className="game-selection">
        {games.map((game, idx) => (
          <GameCard key={idx} {...game} />
        ))}
      </div>
      <p className="scroll-hint">← Scroll for more games →</p>
    </div>
  );
}

export default GameSelection;
