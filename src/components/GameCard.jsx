import React from "react";
import "./GameCard.css";

function GameCard({ name, type, players, img }) {
  return (
    <div className="game-card">
      <div className="game-image">
        <img src={img} alt={name} />
      </div>
      <h2 className="game-title">{name}</h2>
      <p className="game-type">{type}</p>
      <p className="game-players">{players}</p>
    </div>
  );
}

export default GameCard;
