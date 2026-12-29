// Plays whole games without a display and watches for broken states: node tests/simulation.cjs [games]
const assert = require("node:assert"), { read, between } = require("./load.cjs");
const games = +process.argv[2] || 300, knowledge = .68, game = read("game.js");
const cut = (from, to) => between(game, from, to);

// tune changes the rules for an experiment, e.g. code => code.replace("TAILWIND = 2", "TAILWIND = 3")
const create = (tune = code => code) => new Function("knowledge", `${read("questions.js")}\n${tune(read("cards.js"))}
${read("courses.js")}
const random = n => Math.floor(Math.random() * n), shuffle = list => { list = [...list]; for (let i = list.length - 1; i > 0; i--) { const j = random(i + 1); [list[i], list[j]] = [list[j], list[i]]; } return list; };
const Board = { petSpot: i => [i * 60, (i * 37) % 500] }, beep = () => {}, localStorage = 0, writeStore = () => {}, session = { mode: "local" };
const structuredClone = v => { if (!v || typeof v !== "object") return v; if (Array.isArray(v)) return typeof v[0] === "object" ? v.map(structuredClone) : v.slice(); const copy = {}; for (const k in v) copy[k] = structuredClone(v[k]); return copy; };   // the built-in one is slow for small objects
let s, answers = [], seen = [], turnTimer = 0, watch;
${cut("const category =", "const controls =")}
const commit = changes => { const before = s; s = { ...structuredClone(s), ...changes, seq: s.seq + 1 }; watch(before, s); };
${cut("const drawQuestion =", "// ---------- Duel on")}
${cut("// Whoever may walk after the duel", "const evaluate = ()")}

const steps = {
  choose(p) {
    const playable = p.cards.map((_, i) => i).filter(i => usable(s, i));
    if (playable.length && !s.used && Math.random() < .75) return playCard(playable[random(playable.length)]);
    choose(p.pos >= GATE ? CATEGORIES.length : s.offer[0]);
  },
  question() {
    const chance = (s.f[0] === CATEGORIES.length ? knowledge - .2 : knowledge) + s.removed.length * .12 - (s.buff.slow ? .1 : 0);
    answers = s.players.map((_, i) => s.big && i !== s.turn && Math.random() < .35 ? { tip: tipKey(s), guess: 0, ms: Math.random() } : null);   // right and in time
    answer(Math.random() < chance ? 0 : [1, 2, 3].find(i => !s.removed.includes(i)));
  },
  result() {
    if (s.guess !== 0) return afterWrong();
    if (s.f[0] === CATEGORIES.length) return passGate();
    if (s.buff.vodka) return vodkaMove();
    commit({ phase: "ready-to-roll", move: { who: s.turn, kind: "question", rest: 0, stopped: false } });
  },
  slide: () => nextTurn(), skip: () => nextTurn(),
  "ready-to-roll": () => rollDie(), roll: () => afterMove(), move: () => afterMove(), field: () => afterField(), special: () => settle(), settled: () => afterWalk(),
  shop(p) {
    const food = s.foods.filter(i => PETS[i].food.price <= p.coins);
    if (food.length && Math.random() < .85) return buy("f" + food[random(food.length)]);
    const goods = p.cards.length >= MAX_CARDS ? [] : s.goods.filter(i => CARDS[i].price <= p.coins);
    buy(goods.length && Math.random() < .8 ? goods[random(goods.length)] : null);
  },
  pet: p => feed(p.food[s.pet]), fed: () => afterShop(structuredClone(s.players)),
  card: () => commit({ phase: "duel", ...(s.ev === REGISTRATION ? drawCourses() : s.estimate === null ? drawQuestion(random(CATEGORIES.length)) : {}) }),
  duel() {
    const winner = Math.random() < .12 && s.estimate === null ? -1 : s.duelists[random(s.duelists.length)];
    const players = structuredClone(s.players), before = players.map(p => p.pos);
    commit({ phase: "duel-end", winner, before, info: winner < 0 ? "" : duelReward(s, winner, players), players });
  },
  "duel-end": () => duelRolls(s, s.winner) ? commit({ phase: "ready-to-roll", move: { who: s.winner, kind: "duel", rest: 0, stopped: false } }) : nextTurn(),
  "play-card": () => s.move ? afterMove() : commit({ phase: "choose" }),
};
return (count, observer = () => {}, big = false) => {
  watch = observer; s = newGame(["A", "B", "C", "D", "E", "F"].slice(0, count).map((name, fig) => ({ name, fig })), 0, 0, big);
  for (let n = 0; s.phase !== "end" && n < 3000; n++) steps[s.phase](s.players[actor(s)]);
  return s;
};`)(knowledge);

const simulate = create();
module.exports = { simulate, create };
if (require.main === module) for (const [count, big] of [[2, false], [3, false], [4, false], [4, true], [5, true], [6, true]]) {
  let turns = 0, income = 0;
  for (let i = 0; i < games; i++) {
    const end = simulate(count, (before, now) => {
      now.players.forEach((p, k) => {
        assert(p.coins >= 0 && p.cards.length <= 3 && p.pos >= 0 && p.pos !== 49, `Impossible state in ${now.phase}`);
        income += Math.max(0, p.coins - before.players[k].coins);
      });
      if (now.phase === "choose" && before.phase !== "play-card") {
        turns++;
        if (before.move?.kind !== "card" && !before.between) assert.equal(now.turn, (before.turn + 1) % count, "Wrong turn order");
      }
    }, big);
    assert.equal(end.phase, "end", "A game never ended");
  }
  console.log(`simulation ok: ${games} games with ${count} players${big ? " in a big round" : ""}, ${(turns / games).toFixed(1)} turns, ${(income / games / count).toFixed(1)} coins earned per player`);
}
