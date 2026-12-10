const CULT_TRACKS = ["fire", "water", "earth", "air"];
const CULT_AWARDS = [8, 4, 2];
const AREA_AWARDS = [18, 12, 6];

export function awardByRank(values, awards) {
  const points = values.map(() => 0);

  const distinct = [...new Set(values.filter((v) => v > 0))].sort(
    (a, b) => b - a,
  );

  let place = 0;
  for (const value of distinct) {
    if (place >= awards.length) break;

    const tied = values
      .map((v, index) => (v === value ? index : -1))
      .filter((index) => index !== -1);

    const pot = awards
      .slice(place, place + tied.length)
      .reduce((sum, a) => sum + a, 0);
    const share = Math.floor(pot / tied.length);

    tied.forEach((index) => (points[index] = share));
    place += tied.length;
  }

  return points;
}

export function scoreResources(player) {
  const r = player.resources;
  const coins =
    r.coins +
    r.workers +
    r.priests +
    r.powerBowl3 +
    Math.floor(r.powerBowl2 / 2);

  const rate = player.faction === "alchemists" ? 2 : 3;
  return Math.floor(coins / rate);
}

export function calculateFinalScores(players) {
  const cultPoints = players.map(() => 0);
  for (const track of CULT_TRACKS) {
    const positions = players.map((p) => p.cults[track]);
    awardByRank(positions, CULT_AWARDS).forEach(
      (pts, i) => (cultPoints[i] += pts),
    );
  }

  const areaPoints = awardByRank(
    players.map((p) => p.largestArea),
    AREA_AWARDS,
  );

  return players
    .map((player, i) => {
      const breakdown = {
        trackVP: player.currentVP,
        cults: cultPoints[i],
        area: areaPoints[i],
        resources: scoreResources(player),
      };
      const total = Object.values(breakdown).reduce((sum, v) => sum + v, 0);
      return { ...player, breakdown, total };
    })
    .sort((a, b) => b.total - a.total);
}
