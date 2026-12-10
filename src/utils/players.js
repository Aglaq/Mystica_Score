export const emptyPlayer = (n) => ({
  name: `Player ${n}`,
  faction: "",
  currentVP: 0,
  cults: { fire: 0, water: 0, earth: 0, air: 0 },
  largestArea: 0,
  resources: { coins: 0, workers: 0, priests: 0, manaBowl2: 0, manaBowl3: 0 },
});
