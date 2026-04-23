"use client";
import { playerCards } from "../../../entities/player/model/player";
import light from "../styles/light.module.scss";
import type { Player } from "../../../entities/player/model/types";

type PlayerListProps = {
  selectedPlayers: Player[];
  setSelectedPlayers: (players: Player[]) => void;
};

export default function PlayerList({
  selectedPlayers,
  setSelectedPlayers,
}: PlayerListProps) {
  function handleClick(card: Player) {
    if (
      selectedPlayers.length >= 3 &&
      !selectedPlayers.some((player) => player.name === card.name)
    ) {
      return;
    }
    if (selectedPlayers.some((player) => player.name === card.name)) {
      setSelectedPlayers(
        selectedPlayers.filter((prev) => prev.name !== card.name),
      );
    } else {
      setSelectedPlayers([...selectedPlayers, card]);
    }
  }
  return playerCards.map((card) => (
    <div
      onClick={() => handleClick(card)}
      key={card.name}
      className={`${light.card} ${selectedPlayers.some((selectedCard) => selectedCard.name === card.name) ? light.selected : ""}`}
    >
      <h2>{card.name}</h2>
      <p>Attack: {card.attack}</p>
      <p>IQ: {card.iq}</p>
      <p>Speed: {card.speed}</p>
      <p>Rare: {card.rare}</p>
    </div>
  ));
}
