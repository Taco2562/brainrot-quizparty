// Compares the balance for 2 to 6 players in simulated games: node tests/balance.cjs [games]
// Everybody is equally clever here, so every seat should win equally often. Seconds are estimates from the pauses in show() plus time to think.
const { simulate } = require("./simulation.cjs"), games = +process.argv[2] || 3000, SLOPE = 42;
const sum = l => l.reduce((a, b) => a + b, 0), mean = l => l.length ? sum(l) / l.length : 0;
const quantile = (l, q) => [...l].sort((a, b) => a - b)[Math.floor(l.length * q)] ?? 0;
const seconds = (z, before) => ({ choose: 4, question: 8, result: z.guess === 0 ? 1.4 : 2.8, skip: 2.8, slide: 3, "ready-to-roll": .7, field: 1.5, special: 4.5, settled: z.gains?.some(n => n) ? 3.4 : 2.2, shop: 6, pet: 3, fed: 1.9, card: 3.8, duel: z.estimate === null ? 9 : 13, "duel-end": z.estimate === null ? 3.3 : 5.3, "play-card": 2 }[z.phase] ?? (z.phase === "roll" ? 2.4 : 0))
  + (["roll", "move"].includes(z.phase) ? 1.2 + .33 * Math.abs(z.players[z.move.who].pos - z.before[z.move.who]) : 0);

// After a card or its walk the same turn goes on. Jumps from the maths card start a turn with a move.
const startsTurn = (before, now) => now.phase === "choose" ? !(before.phase === "play-card" || (before.move?.kind === "card" && ["move", "settled", "shop", "fed", "pet"].includes(before.phase))) : now.phase === "move" && !!now.move.leap;
const measure = (count, big = false, play = simulate) => {
  const wins = Array(count).fill(0), rounds = [], minutes = [], waits = [], idles = [], coins = [], pushed = [], stolen = [], pots = [], estimates = [], leaderWins = [], played = [], spread = [];
  for (let g = 0; g < games; g++) {
    let time = 0, turns = 0, first = -1, back = 0, taken = 0, cards = 0, guesses = 0, income = 0;
    const own = Array(count).fill(0), busy = Array(count).fill(0);
    const end = play(count, (before, now) => {
      const mover = ["roll", "move"].includes(now.phase) ? now.move.who : now.phase === "duel-end" ? now.winner : now.turn;
      if (startsTurn(before, now)) { turns++; if (own[now.turn]) waits.push(time - own[now.turn]); }
      const active = now.phase === "duel" ? now.duelists : ["choose", "question"].includes(now.phase) ? now.big && now.phase === "question" ? now.players.map((_, i) => i) : [now.turn] : [];
      active.forEach(i => { idles.push(time - busy[i]); });
      time += seconds(now, before);
      active.forEach(i => { busy[i] = time; });
      if (now.phase === "question" || now.phase === "result") own[now.turn] = time;
      if (now.phase === "play-card") cards++;
      if (now.phase === "duel" && now.estimate !== null) guesses++;
      if (now.phase === "special" && now.kind === "pot") pots.push(now.pot);
      now.players.forEach((p, i) => {
        const steps = p.pos - before.players[i].pos, gain = p.coins - before.players[i].coins; income += Math.max(0, gain);
        if (i !== mover && steps < 0) back -= steps;
        if (i !== mover && gain < 0) taken -= gain;
        if (first < 0 && p.pos >= SLOPE) first = i;
      });
    }, big);
    wins[end.winner]++; rounds.push(turns / count); minutes.push(time / 60); coins.push(income / count); pushed.push(back / count); stolen.push(taken / count); estimates.push(guesses); leaderWins.push(first === end.winner ? 1 : 0); played.push(cards / count);
    const last = Math.min(...end.players.map(p => p.pos)); spread.push(50 - last);
  }
  return {
    "wins by seat %": wins.map(w => (w / games * 100).toFixed(1)).join(" "), "fair %": (100 / count).toFixed(1), "own turns": mean(rounds).toFixed(1), minutes: mean(minutes).toFixed(1),
    "wait s (median)": quantile(waits, .5).toFixed(0), "wait s (90 %)": quantile(waits, .9).toFixed(0), "idle s (90 %)": quantile(idles, .9).toFixed(0), "coins earned": mean(coins).toFixed(1), "cards played": mean(played).toFixed(1),
    "fields pushed back by others": mean(pushed).toFixed(1), "coins lost to others": mean(stolen).toFixed(1), "kitty won": mean(pots).toFixed(1), "estimates per game": mean(estimates).toFixed(1), "first on slope wins %": (mean(leaderWins) * 100).toFixed(0), "last player behind": mean(spread).toFixed(0),
  };
}
module.exports = { measure };
const print = columns => { for (const row of Object.keys(Object.values(columns)[0])) console.log(row.padEnd(30), Object.values(columns).map(c => String(c[row]).padStart(10)).join(row.startsWith("wins") ? " | " : "")); };
if (require.main === module) {
  console.log("Normal round with 2 to 6 players"); print([2, 3, 4, 5, 6].map(n => measure(n)));
  console.log("\nBig round with 4 to 6 players"); print([4, 5, 6].map(n => measure(n, true)));
}
