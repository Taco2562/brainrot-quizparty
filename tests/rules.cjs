// Checks cards, events and walking
const assert = require("node:assert"), { read, load, between } = require("./load.cjs");
const { CARDS, EVENTS, GOAL, GATE, SHOPS, GUNTHER_LOOT, SLOPE_START, SPEED_FIELD, SPEED_FINE, steal } = load(read("cards.js"), "CARDS", "EVENTS", "GOAL", "GATE", "SHOPS", "GUNTHER_LOOT", "SLOPE_START", "SPEED_FIELD", "SPEED_FINE", "steal");

const player = (pos = 10, coins = 6, cards = []) => ({ name: "x", pos, coins, cards: [...cards], slowed: false });
const card = name => CARDS.find(c => c.name === name), event = name => EVENTS.find(e => e.name === name);
const positions = players => players.map(p => p.pos), money = players => players.map(p => p.coins);

// ---------- Cards ----------
{
  const me = player(), other = player(20), buff = {};
  ["Doppel-Wumms", "Laminierter Zettel", "Wäre, wäre, Fahrradkette", "Passat, linke Spur"].forEach(n => card(n).run(me, other, buff));
  assert.deepEqual(buff, { double: true, half: true, chance: true, bump: true });
  card("Rundfunkbeitrag").run(me, other, buff); assert.equal(me.coins, 12);
  card("Schienenersatzverkehr").run(me, other, buff); assert(other.slowed);
  assert(!card("Handtuch drauf").canUse(me, other));
  other.cards = [2]; assert(card("Handtuch drauf").canUse(me, other));
  card("Handtuch drauf").run(me, other, buff); assert.deepEqual([me.cards, other.cards], [[2], []]);
  assert(card("Passat, linke Spur").canUse(player(3), player(5)) && !card("Passat, linke Spur").canUse(player(5), player(5)));
}

// ---------- University cards ----------
{
  const me = player(10), other = player(20);
  card("Abgelehnter Antrag").run(me, other, {}); assert.deepEqual([other.pos, other.coins], [15, 11]);
  other.pos = 2; card("Abgelehnter Antrag").run(me, other, {}); assert.equal(other.pos, 0); assert(!card("Abgelehnter Antrag").canUse(me, other));
  assert(card("Uni-Website").canUse(me, other)); assert(!card("Uni-Website").canUse(me, { ...other, skipped: true }));   // nobody misses two turns in a row

  const game = read("game.js"), state = {}; let committed, chance = 0;
  const [startTurn, playCard] = new Function("s", "commit", "Math", `${read("cards.js")} let hasLeft = [], turnTimer = 0; const offerCategories = () => [0, 1, 2];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "const diceCount")} ${between(game, "const victimsFor =", "const nextTurn =")}
    ${between(game, "const startTurn =", "// ---------- Duel on")} return [startTurn, playCard];`)(state, z => { committed = z; Object.assign(state, z); }, Object.assign(Object.create(Math), { random: () => chance, max: Math.max, min: Math.min, ceil: Math.ceil, floor: Math.floor }));
  Object.assign(state, { turn: 0, pets: [{ field: 20, who: 0 }, { field: 30, who: 1 }], buff: {} });
  startTurn([player(1), { ...player(9), website: true, leaps: 2 }], 1);
  assert.deepEqual([committed.phase, committed.turn, committed.players[1].skipped, committed.players[1].leaps], ["skip", 1, true, 2]);    // jumps are kept for later
  startTurn(committed.players, 1);
  assert.deepEqual([committed.phase, committed.move.kind, committed.before, positions(committed.players), committed.players[1].leaps, committed.players[1].skipped], ["move", "card", [1, 9], [1, 11], 1, false]);
  chance = .9; startTurn([player(1), { ...player(9), website: true }], 1);
  assert.deepEqual([committed.phase, committed.buff, committed.players[1].website], ["choose", { slow: true }, false]);
  startTurn([player(1), { ...player(48), leaps: 1 }], 1); assert.equal(committed.phase, "choose");                                        // no jump past the barrier

  Object.assign(state, { turn: 0, phase: "choose", used: false, buff: {}, players: [player(10, 6, [CARDS.indexOf(card("Abgelehnter Antrag")), CARDS.indexOf(card("Abgelehnter Antrag"))]), { ...player(20), shield: true }] });
  playCard(0, 1); assert.deepEqual([committed.blocked, committed.players[1].pos, committed.players[1].shield], [true, 20, false]);        // matcha latte takes one hit
  Object.assign(state, { phase: "choose", used: false }); playCard(0, 1); assert.deepEqual([committed.blocked, committed.players[1].pos], [false, 15]);
}

// ---------- Single events ----------
{
  const a = player(), b = player(20);
  event("Platztausch").run(a, [b]); assert.deepEqual(positions([a, b]), [20, 10]);
  event("Platztausch").run(a, [b]); assert.equal(a.coins, 14);                       // already in front: coins instead
  event("Piratenbeute").run(a, [b]); assert.equal(b.coins, 3);
  const four = [player(30), player(20), player(25), player(2)];
  event("Riesenwelle").run(four[1], [four[0], four[2], four[3]]); assert.deepEqual(positions(four), [26, 20, 21, 0]);
  const pot = [player(1, 2), player(1, 5), player(1, 4)];
  assert.match(event("Münzduell").run(pot[0], [pot[1], pot[2]], [5, 4]), /9/); assert.deepEqual(money(pot), [11, 0, 0]);
}
EVENTS.forEach(e => assert(!!e.roll !== !!e.run, `${e.name}: either rolls or acts`));

// ---------- Every event that can come up changes something for every winner ----------
const pick = list => list[Math.floor(Math.random() * list.length)];
for (let i = 0; i < 60000; i++) {
  const players = Array.from({ length: pick([2, 3, 4, 5, 6]) }, () => player(pick([0, 2, 4, 9, 21, 48]), pick([0, 1, 5, 9]), pick([[], [1], [1, 2, 3]])));
  for (const e of EVENTS.filter(e => e.run && e.weight)) {
    if (e.canUse && !players.every(p => e.canUse(p, players.filter(o => o !== p)))) continue;
    const after = structuredClone(players), winner = pick([...players.keys()]), text = e.run(after[winner], after.filter((_, k) => k !== winner));
    assert.notDeepEqual(after, players, e.name);
    assert(!/ 0 /.test(text), text);
    assert(after.every(p => p.coins >= 0 && p.pos >= 0 && p.cards.length <= 3), e.name);
  }
}

// ---------- Walking: shops, pets, bumping, barrier ----------
{
  const game = read("game.js"), state = { pets: [{ field: 20, who: 0 }, { field: 30, who: 1 }] };
  const advance = new Function("SHOPS", "GOAL", "GATE", "steal", "GUNTHER_LOOT", "SPEED_FIELD", "SPEED_FINE", "s", `let hasLeft = [];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "\n};")}\n}; return advance;`)(SHOPS, GOAL, GATE, steal, GUNTHER_LOOT, SPEED_FIELD, SPEED_FINE, state);

  let players = [player(5), player(8)], walk = advance(players, 0, 6, "question", true);
  assert.deepEqual([players[0].pos, walk.rest, walk.stopped, walk.bumped.length], [7, 4, true, 0]);       // stops at the shop
  walk = advance(players, 0, walk.rest, "question", walk.bump);
  assert.deepEqual([positions(players), walk.bumped, walk.rest], [[11, 6], [1], 0]);                       // then bumps the opponent back
  players = [player(48), player(1)]; advance(players, 0, 6, "question"); assert.equal(players[0].pos, GATE); // nobody passes the barrier by rolling
  state.pets[0].who = -1;
  players = [player(18), player(1)]; walk = advance(players, 0, 5, "question");
  assert.deepEqual([players[0].pos, walk.rest, walk.stopped], [20, 3, true]);                              // stops at a hungry pet
  state.pets = [{ field: 20, who: 1 }, { field: 30, who: 0 }];
  players = [player(25), player(26)]; walk = advance(players, 0, 2, "question");
  assert.deepEqual([walk.loot, money(players)], [3, [9, 3]]);                                              // Gunther steals when overtaking
  state.pets = [{ field: 20, who: -1 }, { field: 30, who: 0 }];
  players = [player(25, 0), player(26, 2), player(27, 9), player(28, 9)]; walk = advance(players, 0, 3, "question", true);
  assert.deepEqual([positions(players), walk.bumped, walk.loot], [[28, 24, 25, 26], [1, 2, 3], 8]);
}

// ---------- Speed camera ----------
{
  const game = read("game.js"), state = { pets: [{ field: 20, who: 0 }, { field: 30, who: 0 }] };
  const advance = new Function("s", `${read("cards.js")} let hasLeft = [];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "const diceCount")} return advance;`)(state);
  const pass = (from, steps, coins, kind = "question") => { const players = [player(from, coins), player(1)], walk = advance(players, 0, steps, kind); return [walk.flashed, walk.fine, players[0].coins]; };
  assert(!SHOPS.some(l => l[0] === SPEED_FIELD) && SPEED_FIELD < GATE);
  assert.deepEqual(pass(SPEED_FIELD - 2, 3, 20), [true, SPEED_FINE, 20 - SPEED_FINE]);
  assert.deepEqual(pass(SPEED_FIELD - 2, 5, 20, "card"), [true, SPEED_FINE, 20 - SPEED_FINE]);              // cards count as well, also when a shop ends the walk
  assert.deepEqual(pass(SPEED_FIELD - 2, 2, 20), [false, 0, 20]);                                          // exactly on the field
  assert.deepEqual(pass(SPEED_FIELD, 3, 20), [false, 0, 20]);                                              // and free when leaving it
  assert.deepEqual(pass(SPEED_FIELD - 1, 2, 2), [true, 2, 0]);                                             // nobody pays more than they have
}

// ---------- Dice cards ----------
{
  const game = read("game.js"), state = {}; let committed;
  const [rollDie, diceCount] = new Function("s", "commit", `${read("cards.js")} let hasLeft = [], turnTimer = 0; const random = n => Math.floor(Math.random() * n);
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "// Each food exists")} return [rollDie, diceCount];`)(state, z => { committed = z; });
  const roll = (buff, { kind = "question", cow = -1, slowed = false } = {}) => {
    Object.assign(state, { phase: "ready-to-roll", ev: 1, buff, move: { who: 0, kind }, pets: [{ field: 20, who: cow }, { field: 30, who: 1 }], players: [{ ...player(0), slowed }, player(0)] });
    rollDie(); return { ...committed, steps: committed.players[0].pos + committed.move.rest };
  };
  const buffOf = name => { const buff = {}; card(name).run(player(), player(), buff); return buff; };
  for (let i = 0; i < 3000; i++) {
    let r = roll({}); assert.deepEqual([r.dice.length, r.steps], [1, r.dice[0]]);
    r = roll(buffOf("Kong Strong")); assert.deepEqual([r.dice.length, r.steps], [2, r.dice[0] + r.dice[1]]);
    r = roll(buffOf("Kong Strong"), { cow: 0, slowed: true }); assert.equal(r.steps, Math.ceil((r.dice[0] + r.dice[1] + (r.moo ? 2 : 0)) / 2));
    r = roll(buffOf("Nougat Crossong")); assert(r.dice[0] >= 4 && r.dice[0] <= 6 && r.steps === r.dice[0]);
    r = roll(buffOf("Pudding mit Gabel"), { cow: 0 }); assert.equal(r.steps, r.dice[0] < 4 ? 1 : (r.dice[0] + (r.moo ? 2 : 0)) * 3);
    r = roll(buffOf("Pudding mit Gabel"), { kind: "duel" }); assert.equal(r.steps, r.dice[0] * 2);              // a duel roll ignores dice cards
    assert.deepEqual(r.buff, {});
  }
}

// ---------- Big round: tailwind and guessing along ----------
{
  const game = read("game.js"), state = {}; let committed;
  const [rollDie, answer, tipKey] = new Function("s", "commit", "answers", `${read("cards.js")} let hasLeft = [], turnTimer = 0; const random = n => Math.floor(Math.random() * n), CATEGORIES = [0, 1, 2], performance = 0, session = 0, Net = 0, beep = 0;
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const mayTip =", "// What a wrong answer costs")} ${between(game, "const advance =", "// Each food exists")} return [rollDie, answer, tipKey];`)(state, z => { committed = z; }, state.answers = []);
  const six = () => Array.from({ length: 6 }, () => ({ ...player(1), ok: 0, total: 0 }));
  for (const [big, kind, more] of [[true, "question", 2], [true, "duel", 0], [false, "question", 0], [undefined, "question", 0]]) {
    Object.assign(state, { big, phase: "ready-to-roll", ev: 0, buff: {}, turn: 0, move: { who: 0, kind }, pets: [{ field: 20, who: 1 }, { field: 30, who: 1 }], players: six() });
    rollDie(); assert.equal(committed.players[0].pos - 1 + committed.move.rest, committed.dice[0] + more);
  }
  const ask = (big, f, tips) => { Object.assign(state, { big, phase: "question", f, gone: ["a"], removed: [], buff: {}, players: six(), turn: 0 }); state.answers.length = 0; tips.forEach(([i, guess, ms, old]) => { state.answers[i] = { tip: old ? "0:x" : tipKey(state), guess, ms }; }); answer(0); return [committed.tip, ...money(committed.players)]; };
  assert.deepEqual(ask(true, [1, 5], [[0, 0, 1], [1, 2, 5], [2, 0, 900], [4, 0, 700], [5, 0, 1, true]]), [4, 6, 6, 6, 6, 7, 6]);   // fastest right one; not the player on turn, no old tips
  assert.equal(ask(true, [3, 5], [[1, 0, 5]])[0], -1);                                                    // nobody guesses along at the gate
  assert.equal(ask(false, [1, 5], [[1, 0, 5]])[0], -1);
}

// ---------- Slippery slope behind the last shop ----------
{
  const game = read("game.js"), state = {}; let committed, skipped = 0;
  const [slideFor, afterWrong] = new Function("s", "commit", "nextTurn", `${read("cards.js")} let hasLeft = [];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const slideFor =", "// Walks n fields")} return [slideFor, afterWrong];`)(state, z => { committed = z; }, () => { skipped++; });
  assert.equal(SLOPE_START, 42);
  assert.equal(slideFor([player(41), player(1)], 0), null);                                                // not yet at the shop itself
  assert.deepEqual(slideFor([player(48), player(20)], 0), { fields: 3, coins: 5, to: 1 });
  assert.deepEqual(slideFor([player(42, 2), player(20)], 0), { fields: 1, coins: 2, to: 1 });              // the last shop catches everybody
  assert.deepEqual(slideFor([player(45), player(48)], 0), { fields: 1, coins: 0, to: -1 });                // the last one is spared
  assert.deepEqual(slideFor([player(45), player(45)], 0), { fields: 1, coins: 0, to: -1 });
  assert.equal(slideFor([player(47), player(9, 8), player(9, 3), { ...player(2), out: true }], 0).to, 2);  // a tie goes to the poorer one, quitters get nothing
  Object.assign(state, { turn: 0, players: [player(48), player(20)] }); afterWrong();
  assert.deepEqual([committed.phase, committed.before, positions(committed.players), money(committed.players)], ["slide", [48, 20], [45, 20], [1, 11]]);
  state.players = [player(30), player(20)]; afterWrong(); assert.equal(skipped, 1);
}
// ---------- Special fields ----------
{
  const { SPECIAL_FIELDS, COURSE_FIELDS, SPECIALS, RED_FIELDS, GREEN_FIELDS, POT_START, fieldKind, nextStop } = load(read("cards.js"), "SPECIAL_FIELDS", "COURSE_FIELDS", "SPECIALS", "RED_FIELDS", "GREEN_FIELDS", "POT_START", "fieldKind", "nextStop");
  const fields = Object.values(SPECIAL_FIELDS).flat();
  assert.equal(new Set(fields).size, fields.length);
  fields.forEach(f => assert(![...RED_FIELDS, ...GREEN_FIELDS, ...SHOPS.map(l => l[0]), SPEED_FIELD, ...COURSE_FIELDS].includes(f) && f < SLOPE_START, `Field ${f} is taken`));
  const normal = Array.from({ length: GATE }, (_, i) => i + 1).filter(i => fieldKind(i) === "blue").length;
  assert(normal >= fields.length, "At least half of the blue fields stay normal");

  const run = (kind, name, me, rivals = [player(5, 2)], pot = 5) => { const t = { sp: [me, ...rivals], who: 0, rivals: rivals.map((_, i) => i + 1), victim: 1, pot }, info = SPECIALS[kind].outcomes.find(o => o.name === name).run(t); assert(info); return t; };
  const [first, second] = SPECIAL_FIELDS.train, last = SPECIAL_FIELDS.train.at(-1);
  assert.deepEqual([nextStop(first, -1), nextStop(first, 1), nextStop(last, 1)], [undefined, second, undefined]);
  assert.equal(run("train", "Pünktlich!", player(first)).sp[0].pos, second);
  assert.equal(run("train", "Falsches Gleis", player(second)).sp[0].pos, first);
  assert.deepEqual([run("train", "Pünktlich!", player(last, 6)).sp[0].pos, run("train", "Falsches Gleis", player(first, 6)).sp[0].coins], [last, 10]);   // terminus
  assert(run("train", "+60 MIN", player(first)).sp[0].late);
  let t = run("tax", "Nachzahlung", player(3, 3)); assert.deepEqual([money(t.sp), t.pot], [[0, 2], 8]);                    // nobody pays more than they have
  t = run("tax", "Steuerprüfung", player(3, 9)); assert.deepEqual([money(t.sp), t.pot], [[4, 2], 10]);
  t = run("tax", "Soli für alle", player(3, 9)); assert.deepEqual([money(t.sp), t.pot], [[6, 0], 10]);
  t = run("tax", "Erstattung", player(3, 9)); assert.deepEqual([money(t.sp), t.pot], [[19, 2], 5]);
  t = run("wheel", "Platztausch", player(6)); assert.deepEqual(positions(t.sp), [5, 6]);
  assert.equal(run("wheel", "Eine Karte", player(6)).sp[0].cards.length, 1);
  assert.equal(run("wheel", "Eine Karte", player(6, 1, [1, 2, 3])).sp[0].coins, 9);
  t = run("pot", "Kassensturz", player(14, 1), undefined, 17); assert.deepEqual([t.sp[0].coins, t.pot], [18, POT_START]);

  // Whoever is stuck on the platform misses exactly one turn, and nobody passes on food they can no longer use
  const game = read("game.js"), state = {}; let committed;
  const [startTurn, settle] = new Function("s", "commit", `${read("cards.js")} let hasLeft = []; const random = n => Math.floor(Math.random() * n), offerCategories = () => [0, 1, 2];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "const diceCount")} ${between(game, "const specialTurn =", "const vodkaMove")}
    ${between(game, "const startTurn =", "// ---------- Duel on")} return [startTurn, settle];`)(state, z => { committed = z; Object.assign(state, z); });
  Object.assign(state, { turn: 0, pot: 5, pets: [{ field: 20, who: -1 }, { field: 30, who: -1 }] });
  startTurn([{ ...player(12), late: true }, player(1)], 0); assert.deepEqual([committed.phase, committed.late, committed.players[0].late], ["skip", true, false]);
  startTurn(committed.players, 0); assert.equal(committed.phase, "choose");
  Object.assign(state, { move: { who: 0, kind: "question" }, kind: "train", outcome: 0, victim: -1, players: [{ ...player(12), food: [true, false] }, { ...player(1), food: [false, false] }] });
  settle(); assert.deepEqual([committed.phase, committed.before, positions(committed.players), committed.gains, committed.players[0].food], ["settled", [12, 1], [21, 1], [8, 0], [false, false]]);

  // The special fields work after every walk: for whoever walked, and a card move goes on with the question
  const walk = (kind, who, pos) => {
    let after;
    const [arrived, afterWalk] = new Function("s", "commit", "nextTurn", `${read("cards.js")} const random = () => 0, hasLeft = [];
      ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const arrived =", "const settle =")} return [arrived, afterWalk];`)(
      { turn: 0, pot: 5, move: { who, kind, rest: 0 }, players: [0, 1].map(i => player(i === who ? pos : 2)) }, z => after = z, () => after = { phase: "next" });
    arrived(); const first = after; afterWalk(); return [first.phase, first.kind, after.phase];
  };
  for (const [kind, fields] of Object.entries(SPECIAL_FIELDS)) for (const pos of fields) {
    assert.deepEqual(walk("question", 0, pos), ["special", kind, "next"]);
    assert.deepEqual(walk("card", 0, pos), ["special", kind, "choose"]);
    for (const who of [0, 1]) assert.deepEqual(walk("duel", who, pos), ["special", kind, "next"]);
  }
  assert.equal(walk("duel", 1, 11)[0], "next"); assert.equal(walk("card", 0, 11)[0], "choose");
}
console.log("rules ok");
