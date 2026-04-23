export function calculateTeamPower(
  team: { attack: number; iq: number; speed: number }[],
) {
  return team.reduce((total, player) => {
    if (player) {
      return total + player.attack + player.iq + player.speed;
    }
    return total;
  }, 0);
}

export function battle(
  team1: { attack: number; iq: number; speed: number }[],
  team2: { attack: number; iq: number; speed: number }[],
) {
  const power1 = calculateTeamPower(team1);
  const power2 = calculateTeamPower(team2);
  return power1 > power2
    ? "Team 1 wins!"
    : power2 > power1
      ? "Team 2 wins!"
      : "It's a tie!";
}
