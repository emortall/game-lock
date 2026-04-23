"use client";

import Cards from "../widgets/player-list/ui/PlayerList";
import { battle } from "../features/battle/model/battle";
import { playerCards } from "../entities/player/model/player";
import { useState } from "react";
import { Player } from "../entities/player/model/types";

export default function Home() {
  const [result, setResult] = useState("");
  const [enemyTeam, setEnemyTeam] = useState<Player[]>([]);
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [coins, setCoins] = useState(0);
  const [wins, setWins] = useState(0);

  const [battlePhase, setBattlePhase] = useState<
    "idle" | "fighting" | "result"
  >("idle");

  function generateEnemyTeam() {
    return [...playerCards].sort(() => Math.random() - 0.5).slice(0, 3);
  }

  function handleFight() {
    setBattlePhase("fighting");
    setResult("");

    const enemy = generateEnemyTeam();
    setEnemyTeam(enemy);

    setTimeout(() => {
      const res = battle(selectedPlayers, enemy);

      setResult(res);
      setBattlePhase("result");

      if (res.includes("Team 1 wins")) {
        setCoins((prev) => prev + 100);
        setWins((prev) => prev + 1);
      }
    }, 1000);
  }

  return (
    <div className="min-h-screen p-10 bg-gray-900 text-white">
      {/* STATS */}
      <div className="flex gap-6 mb-6 text-lg">
        <span>💰 Coins: {coins}</span>
        <span>🏆 Wins: {wins}</span>
      </div>

      <div className="flex justify-between items-start gap-10">
        {/* YOUR TEAM */}
        <div className="flex-1">
          <h2 className="text-xl mb-4">Your Team</h2>
          <Cards
            selectedPlayers={selectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
          />
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center justify-center gap-4">
          <span className="text-3xl font-bold">VS</span>

          <button
            disabled={
              battlePhase === "fighting" || selectedPlayers.length !== 3
            }
            className="w-32 h-10 bg-blue-500 rounded-lg hover:bg-blue-600 active:bg-blue-700 disabled:opacity-50"
            onClick={handleFight}
          >
            Fight
          </button>

          {battlePhase === "fighting" && (
            <span className="text-yellow-400 text-2xl animate-pulse">
              ⚔️ Fighting...
            </span>
          )}

          {battlePhase === "result" && (
            <span
              className={`text-lg font-bold ${
                result.includes("wins") ? "text-green-400" : "text-red-400"
              }`}
            >
              {result}
            </span>
          )}
        </div>

        {/* ENEMY */}
        <div className="flex-1">
          <h2 className="text-xl mb-4">Enemy</h2>

          {enemyTeam.length === 0 ? (
            <p className="text-gray-400">No enemy yet</p>
          ) : (
            <div className="flex flex-col gap-2">
              {enemyTeam.map((card) => (
                <div
                  key={card.name}
                  className="p-3 bg-red-800 rounded-lg border border-red-500"
                >
                  <h3>{card.name}</h3>
                  <p>ATK: {card.attack}</p>
                  <p>IQ: {card.iq}</p>
                  <p>SPD: {card.speed}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
