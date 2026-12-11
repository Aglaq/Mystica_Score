// src/utils/calculateScore.js
// Final scoring for Terra Mystica.
// Check the constants and resource rules against your rulebook.

export const CULT_TRACKS = ["fire", "water", "earth", "air"];
export const CULT_AWARDS = [8, 4, 2]; // 1st, 2nd, 3rd on each cult track
export const AREA_AWARDS = [18, 12, 6]; // 1st, 2nd, 3rd for largest area
export const COINS_PER_VP = 3;
export const ALCHEMISTS_COINS_PER_VP = 2;

/**
 * Gives points by rank. Tied players split the points for the places
 * they share, rounded down. Zero values never score.
 */
export function awardByRank(values, awards) {
  const points = values.map(() => 0);
  const distinct = [...new Set(values.filter((v) => v > 0))].sort(
    (a, b) => b - a,
  );

  let place = 0;
  for (const value of distinct) {
    if (place >= awards.length) break;

    const tied = values
      .map((v, i) => (v === value ? i : -1))
      .filter((i) => i !== -1);

    const pot = awards
      .slice(place, place + tied.length)
      .reduce((s, a) => s + a, 0);
    const share = Math.floor(pot / tied.length);

    tied.forEach((i) => (points[i] = share));
    place += tied.length;
  }
  return points;
}

export function resourceVP(player) {
  const r = player.resources;

  // Each coin, worker, priest and bowl III power is one unit in the pool.
  // Every 2 power in bowl II is one unit, rounded down.
  const pool =
    r.coins + r.workers + r.priests + r.manaBowl3 + Math.floor(r.manaBowl2 / 2);

  const rate =
    player.faction === "alchemists" ? ALCHEMISTS_COINS_PER_VP : COINS_PER_VP;
  return Math.floor(pool / rate);
}

/** True when DONE can be pressed: at least 2 players, all with a faction. */
export function canCalculate(players) {
  return players.length >= 2 && players.every((p) => p.faction !== "");
}

/**
 * Scores all players together, since cult and area points depend on
 * the other players. Returns players sorted from highest to lowest total.
 */
export function calculateFinalScores(players) {
  const cultPoints = players.map(() => 0);
  for (const track of CULT_TRACKS) {
    awardByRank(
      players.map((p) => p.cults[track]),
      CULT_AWARDS,
    ).forEach((pts, i) => (cultPoints[i] += pts));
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
        resources: resourceVP(player),
      };
      const total = Object.values(breakdown).reduce((s, v) => s + v, 0);
      return { ...player, breakdown, total };
    })
    .sort((a, b) => b.total - a.total);
}
