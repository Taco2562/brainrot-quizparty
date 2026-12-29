// Game flow. Every game state is a small JSON object; online games exchange exactly this object.
{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const random = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = random(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const readStore = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
const writeStore = (s, k, v) => { try { v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch {} };
const ANSWER_TIME = 20;   // seconds per question
const ROLL_WAIT = 20;     // seconds until a die rolls by itself online although the player rolls by hand
const ICONS = {
  italian_brainrot: "M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2.500 2.500 0 0 1 0 5h-2M9 3v3M12 3v3",
  quantenphysik: "M12 12h.01M12 8c5 0 9 1.800 9 4s-4 4-9 4-9-1.800-9-4 4-4 9-4M8.500 14C6 9.700 5.500 5.300 7.500 4.200s5.500 1.500 8 5.800 3 8.700 1 9.800-5.500-1.500-8-5.800",
  deutsche_klassiker: "M4 4h16v12h-9l-5 5v-5H4zM8 9h8M8 12h5",
  tiktok_brainrot: "M4 5h16v11H4zM8 20h8M8 9q2-2 4 0t4 0M8 13h8",
  deutschrap: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6",
  talahoon: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8 17h8L14 4h4",
  vine: "M3 5h18v14H3zM10 9l5 3-5 3z",
  other: "M9 9a3 3 0 1 1 4 2.8q-1 .6-1 2.2M12 17.5h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18",   // for categories without an icon of their own
};
const iconSvg = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, icon = k => iconSvg(ICONS[k.id] ?? ICONS.other);
const COIN = `<svg class="mz" viewBox="0 0 20 20" aria-label="Münzen"><circle cx="10" cy="10" r="9" fill="#f4c64e" stroke="#2b2230" stroke-width="2"/><path d="M10 6v8" stroke="#2b2230" stroke-width="3" stroke-linecap="round"/></svg>`;

// The questions load in the background while the menu is already usable. A game waits for them.
const questionsReady = new Promise(done => { $("questions").addEventListener("load", done); $("questions").addEventListener("error", () => toast("Die Fragen konnten nicht geladen werden. Bitte lade die Seite neu.")); });

// ---------- Sound ----------
let soundOn = readStore(localStorage, "qp-sound") ?? true, ac;
const beep = (...tones) => { if (!soundOn) return; try { ac ??= new AudioContext(); ac.resume(); tones.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch {} };
let autoRoll = readStore(localStorage, "qp-roll") ?? true;   // false: roll by hand, everybody decides that for themselves
// A form with a folded corner, its lines are also the three bars of a menu icon. Drawn anew each time, because two copies must not share the id of their shadow.
const formIcon = () => `<svg class="form-icon" viewBox="0 0 46 54" aria-hidden="true">${shape("M4 4H31L42 15V50H4Z", "#fffaf0", { k: .8 }) + shape("M31 4V15H42Z", "#cfc6b4", { sh: 0, w: .8 })}<path d="M9 9h18v7H9z" fill="#4f8a63"/>${[25, 33.500, 42].map(y => line(`M10 ${y}h4`, "#4f8a63", 4.500) + line(`M20 ${y}h16`, INK, 4)).join("")}</svg>`;

// ---------- State ----------
let session = readStore(sessionStorage, "qp-game");           // {mode:"local"|"bot"|"online", me, id, s}
let menu = Object.assign({ mode: "local", names: ["Spieler 1", "Spieler 2"], figs: [0, 2] }, readStore(localStorage, "qp-menu"));
let s = null, generation = 0, pending = null, running = false, turnTimer = 0, lastChange = 0;
let seen = readStore(localStorage, "qp-seen") || [];

const category = k => k === CATEGORIES.length ? BARRIER : CATEGORIES[k];
const offerCategories = () => shuffle(CATEGORIES.map((_, i) => i)).slice(0, 3);
// Two different fields some distance apart, each with a shop that comes before it
const placePets = () => {
  const fields = shuffle(Array.from({ length: PET_TO - PET_FROM + 1 }, (_, i) => PET_FROM + i).filter(i => Board.petSpot(i) && i !== SPEED_FIELD && !SHOPS.some(l => l[0] === i)));
  const a = fields[0], b = fields.find(f => Math.abs(f - a) > 2 && Math.hypot(Board.petSpot(f)[0] - Board.petSpot(a)[0], Board.petSpot(f)[1] - Board.petSpot(a)[1]) > 90);
  return [a, b].map(field => { const shopsBefore = SHOPS.map(l => l[0]).filter(l => l < field); return { field, shop: shopsBefore[random(shopsBefore.length)], who: -1 }; });
};
const newGame = (people, turn, seq = 0, big = false) => ({ big, seq: seq + 1, n: Math.random(), phase: "choose", turn, offer: offerCategories(), gone: [], buff: {}, used: false, since: 0, pot: POT_START, pets: placePets(), estimate: null, between: false, stakes: people.map(() => 0), duelists: people.map((_, i) => i), players: people.map(p => ({ name: p.name, fig: p.fig, out: !!p.out, pos: 0, ok: 0, total: 0, coins: START_COINS, cards: [], slowed: false, leaps: 0, website: false, late: false, skipped: false, shield: false, food: [false, false] })) });
// Who has to act: when rolling, in a shop or at a pet this can also be the other player after a duel
const actor = z => ["ready-to-roll", "special", "settled", "shop", "pet", "fed"].includes(z.phase) ? z.move.who : z.turn;
// Two to six people play online. hasLeft: has left the game, awaySince: when the connection was lost (0 = connected)
let hasLeft = [], awaySince = [];
const activePlayers = sp => sp.map((_, i) => i).filter(i => !sp[i].out && !hasLeft[i]);
const others = (sp, who) => activePlayers(sp).filter(i => i !== who);
const nextPlayer = (sp, i) => { const a = activePlayers(sp); return a.find(k => k > i) ?? a[0] ?? i; };
const isCrowd = z => activePlayers(z.players).length > 2;
const GRACE_PERIOD = 20000;   // how long the game waits for somebody without a connection before it goes on, as long as two others are there
const isAbsent = i => !!hasLeft[i] || (!!awaySince[i] && Date.now() - awaySince[i] > GRACE_PERIOD && !!s && activePlayers(s.players).filter(k => !awaySince[k]).length > 1);
// The host's browser acts for whoever is absent
const controls = z => session.mode !== "online" || actor(z) === session.me || (session.me === 0 && isAbsent(actor(z)));
const isMe = z => session.mode === "local" || (session.mode === "bot" ? actor(z) === 0 : actor(z) === session.me);

// Accept data from other players only in the expected form
const validate = z => {
  try {
    const isInt = (v, max) => Number.isInteger(v) && v >= 0 && v <= max, number = z?.players?.length;
    if (!z || !isInt(z.seq, 1e9) || !["choose", "question", "result", "skip", "slide", "ready-to-roll", "roll", "move", "field", "special", "settled", "shop", "pet", "fed", "card", "duel", "duel-end", "play-card", "end"].includes(z.phase) || !(number >= 2 && number <= SEATS_BIG) || !(z.big === undefined || typeof z.big === "boolean") || !isInt(z.turn, number - 1)) return null;
    if (!z.players.every(p => typeof p.name === "string" && isInt(p.fig, Board.FIGURES.length - 1) && isInt(p.pos, GOAL) && isInt(p.ok, 999) && isInt(p.total, 999) && isInt(p.coins, 9999) && isInt(p.leaps ?? 0, LEAPS_LATER) && Array.isArray(p.cards) && p.cards.length <= MAX_CARDS && p.cards.every(k => isInt(k, CARDS.length - 1)))) return null;
    if (!isInt(z.pot, 99999) || !isInt(z.since, 9999) || z.stakes.length !== number || !(Array.isArray(z.duelists) && z.duelists.length && z.duelists.every((i, n) => isInt(i, number - 1) && z.duelists.indexOf(i) === n)) || !z.stakes.every(n => isInt(n, STAKE)) || z.pets.length !== PETS.length || !z.pets.every(b => Board.petSpot(b.field) && SHOPS.some(l => l[0] === b.shop) && (b.who === -1 || isInt(b.who, number - 1))) || !z.players.every(p => p.food.length === PETS.length) || !(z.estimate === null || isInt(z.estimate, ESTIMATES.length - 1))) return null;
    if (!z.buff || typeof z.buff !== "object") return null;
    if (z.offer?.length !== 3 || !z.offer.every(k => isInt(k, CATEGORIES.length - 1)) || !Array.isArray(z.gone)) return null;
    if (["slide", "roll", "move", "settled", "duel-end", "play-card"].includes(z.phase) && !(z.before?.length === number && z.before.every(p => isInt(p, GOAL)))) return null;
    if ((["question", "result"].includes(z.phase) || (["duel", "duel-end"].includes(z.phase) && z.estimate === null && z.ev !== REGISTRATION)) && !(z.f?.length === 2 && category(z.f[0])?.questions[z.f[1]] && [...z.ord].sort().join() === "0,1,2,3")) return null;
    if (z.phase === "slide" && !(isInt(z.slide?.fields, SLIDE_FIELDS) && isInt(z.slide.coins, SLIDE_COINS) && (z.slide.to === -1 || isInt(z.slide.to, number - 1)))) return null;
    if (z.phase === "result" && !(Number.isInteger(z.guess) && isInt((z.tip ?? -1) + 1, number))) return null;
    if ((["ready-to-roll", "roll", "move", "special", "settled", "shop", "pet", "fed"].includes(z.phase) || (z.phase === "play-card" && z.move)) && !(z.move && isInt(z.move.who, number - 1) && isInt(z.move.rest, GOAL) && ["question", "duel", "card", "gate"].includes(z.move.kind))) return null;
    if (z.move?.flashed && !isInt(z.move.fine, SPEED_FINE)) return null;
    if (z.phase === "roll" && !(Array.isArray(z.dice) && [1, 2].includes(z.dice.length) && z.dice.every(d => isInt(d, 6) && d > 0) && typeof z.info === "string")) return null;
    if (["ready-to-roll", "roll"].includes(z.phase) && z.move.kind === "duel" && !isInt(z.ev, EVENTS.length - 1)) return null;
    if (z.phase === "question" && !(Array.isArray(z.removed) && z.removed.every(i => isInt(i, 3)))) return null;
    if (z.phase === "field" && !(Number.isInteger(z.delta) && ["blue", "red"].includes(z.kind))) return null;
    if (["special", "settled"].includes(z.phase) && !(Object.hasOwn(SPECIALS, z.kind) && isInt(z.outcome, SPECIALS[z.kind].outcomes.length - 1) && isInt(z.victim + 1, number))) return null;
    if (z.phase === "settled" && !(typeof z.info === "string" && z.gains?.length === number && z.gains.every(Number.isInteger))) return null;
    if (z.phase === "shop" && !(Array.isArray(z.foods) && z.foods.every(b => isInt(b, PETS.length - 1)) && z.goods?.length === 3 - z.foods.length && z.goods.every(k => isInt(k, CARDS.length - 1)))) return null;
    if (["card", "duel", "duel-end"].includes(z.phase) && !isInt(z.ev, EVENTS.length - 1)) return null;
    if (["duel", "duel-end"].includes(z.phase) && z.ev === REGISTRATION && !(z.estimate === null && z.rows?.length === COURSE_ROWS && z.rows.every(r => r?.length === 3 && /^\d\d-\d{4}$/.test(r[0]) && COURSES[r[1]]?.[r[2]]) && z.ord?.length === COURSE_ROWS && z.rows.every((_, i) => z.ord.includes(i)))) return null;
    if (z.phase === "duel-end" && !(Number.isInteger(z.winner) && z.winner >= -1 && z.winner < number && typeof z.info === "string")) return null;
    if (z.phase === "duel-end" && z.estimate !== null && !(z.guesses?.length === number && z.guesses.every(t => Number.isInteger(t) && t >= -1 && t < 1e9))) return null;
    if (["pet", "fed"].includes(z.phase) && !isInt(z.pet, PETS.length - 1)) return null;
    if (z.phase === "play-card" && !isInt(z.card, CARDS.length - 1)) return null;
    if (z.phase === "end" && !isInt(z.winner, number - 1)) return null;
    return z;
  } catch { return null; }
};

const publish = z => Net.state(z);
const commit = changes => {
  const z = { ...structuredClone(s), ...changes, seq: s.seq + 1, n: Math.random() };
  // Whoever has left is out. Their food and pets become available again.
  z.players.forEach((p, i) => { if (!hasLeft[i] || p.out) return; p.out = true; p.food = p.food.map(() => false); z.pets.forEach(b => { if (b.who === i) b.who = -1; }); });
  if (session.mode === "online") publish(z);
  receive(z);
};
const receive = z => {
  s = z; lastChange = Date.now(); session.s = z; writeStore(sessionStorage, "qp-game", session);
  pending = z; if (!running) loop();
};
const loop = async () => {
  running = true; const g = generation;
  while (pending && g === generation) { const z = pending; pending = null; await show(z, g); }
  if (g === generation) running = false;
};
const pause = ms => new Promise(r => setTimeout(r, ms));

// ---------- Turns ----------
const drawQuestion = k => {   // a question from category k that has not been asked yet
  const all = category(k).questions.map((_, i) => i), key = i => category(k).id + i;
  let free = all.filter(i => !s.gone.includes(key(i)));
  if (!free.length) free = all;
  const fresh = free.filter(i => !seen.includes(key(i)));   // prefer questions this device has not seen yet
  if (!fresh.length) seen = seen.filter(x => !all.some(i => key(i) === x));
  const pool = fresh.length ? fresh : free, q = pool[random(pool.length)];
  seen.push(key(q)); writeStore(localStorage, "qp-seen", seen);
  return { f: [k, q], ord: shuffle([0, 1, 2, 3]), gone: [...s.gone, key(q)], since: s.since + 1 };
};
const estimateDue = () => s.since >= ESTIMATE_EVERY - 1;
const drawEstimate = () => {
  const all = ESTIMATES.map((_, i) => i), free = all.filter(i => !s.gone.includes("estimate" + i)), fresh = free.filter(i => !seen.includes("estimate" + i));
  if (!fresh.length) seen = seen.filter(x => !x.startsWith("estimate"));
  const pool = fresh.length ? fresh : free.length ? free : all, q = pool[random(pool.length)];
  seen.push("estimate" + q); writeStore(localStorage, "qp-seen", seen);
  return { estimate: q, gone: [...s.gone, "estimate" + q], since: 0 };
};
const drawCourses = () => {   // the list for the course registration, prefers courses this device has not seen yet
  const numbers = l => l.filter(k => typeof k === "string" && k.startsWith("course")).map(k => +k.slice(6)), used = numbers(s.gone), known = [...new Set([...used, ...numbers(seen)])];
  if (known.length >= COURSES.length) seen = seen.filter(k => !k.startsWith("course"));
  const rows = courseList(known.length < COURSES.length ? known : used, random), key = "course" + rows[0][1];
  seen.push(key); writeStore(localStorage, "qp-seen", seen);
  return { rows, ord: shuffle(rows.map((_, i) => i)), gone: [...s.gone, key] };
};
const choose = k => {
  if (s.phase !== "choose") return;
  beep(520, 700);
  commit({ phase: "question", ...drawQuestion(k), removed: s.buff.half ? shuffle([1, 2, 3]).slice(0, 2) : [] });
};
// Big round: whoever is not on turn may guess along. The key stays the same for a second chance.
const mayTip = z => z.big && z.f[0] !== CATEGORIES.length;
const tipKey = z => `${z.gone.length}:${z.f.join("-")}`;
const fastestTip = z => !mayTip(z) ? -1 : others(z.players, z.turn).filter(i => answers[i]?.tip === tipKey(z) && answers[i].guess === 0 && Number.isFinite(answers[i].ms)).sort((a, b) => answers[a].ms - answers[b].ms)[0] ?? -1;
let tipShown = { key: "", t0: 0 };
const sendTip = (z, guess) => {
  if (s !== z || z.phase !== "question" || answers[session.me]?.tip === tipKey(z)) return;
  const d = { tip: tipKey(z), guess, ms: performance.now() - tipShown.t0 };
  answers[session.me] = d; Net.answer(d); beep(600); markTip(z);
};
const markTip = z => {   // the own guess stays marked, also after a reload or a second chance
  const mine = answers[session.me]; if (mine?.tip !== tipKey(z)) return;
  $("modal").querySelectorAll("[data-a]").forEach(b => { b.disabled = true; b.classList.toggle("mine", +b.dataset.a === mine.guess); });
  if ($("tip-note")) $("tip-note").textContent = "Dein Tipp steht. Gleich kommt die Auflösung.";
};
const answer = guess => {   // guess: index of the original answer, 0 is correct, -1 = time is up
  if (s.phase !== "question") return;
  clearTimeout(turnTimer);
  if (guess !== 0 && s.buff.chance) return commit({ phase: "question", removed: guess > 0 ? [...s.removed, guess] : s.removed, buff: { ...s.buff, chance: false }, second: true });
  const sp = structuredClone(s.players), p = sp[s.turn];
  p.total++; if (guess === 0) p.ok++;
  const tip = fastestTip(s); if (tip >= 0) sp[tip].coins += TIP_COINS;
  commit({ phase: "result", guess, tip, players: sp, buff: guess === 0 ? s.buff : {}, second: false });
};
// What a wrong answer costs player `who` on the slippery slope, null anywhere else. to = who gets the coins, -1 = nobody
const slideFor = (sp, who) => {
  const p = sp[who]; if (p.pos < SLOPE_START) return null;
  const last = others(sp, who).filter(i => sp[i].pos < p.pos).sort((a, b) => sp[a].pos - sp[b].pos || sp[a].coins - sp[b].coins)[0] ?? -1;
  return { fields: Math.min(last < 0 ? SLIDE_FIELDS_LAST : SLIDE_FIELDS, p.pos - SLOPE_START + 1), coins: last < 0 ? 0 : Math.min(SLIDE_COINS, p.coins), to: last };
};
const afterWrong = () => {
  const slide = slideFor(s.players, s.turn); if (!slide) return nextTurn();
  const sp = structuredClone(s.players), before = sp.map(p => p.pos);
  sp[s.turn].pos -= slide.fields; if (slide.coins) steal(sp[s.turn], sp[slide.to], slide.coins);
  commit({ phase: "slide", before, players: sp, slide });
};
// Walks n fields but stops at the next shop and at hungry pets. rest = steps still to go afterwards.
// With the bump card every rival that is hit or overtaken flies back 2 fields.
const advance = (sp, who, n, kind, bump = false) => {
  const p = sp[who], from = p.pos, target = Math.min(GATE, p.pos + n), stop = [...SHOPS.map(l => l[0]), ...s.pets.filter(b => b.who < 0).map(b => b.field)].sort((a, b) => a - b).find(k => k > p.pos && k <= target);
  p.pos = stop ?? target;
  const bumped = []; let loot = 0;
  for (const i of others(sp, who)) {
    const rival = sp[i], crash = bump && from < rival.pos && p.pos >= rival.pos;
    if (s.pets[1].who === who && from <= rival.pos && (crash || p.pos > rival.pos)) loot += steal(rival, p, GUNTHER_LOOT);   // Gunther steals when overtaking
    if (crash) { rival.pos = Math.max(0, rival.pos - 2); bumped.push(i); }
  }
  const flashed = from < SPEED_FIELD && p.pos > SPEED_FIELD, fine = flashed ? Math.min(SPEED_FINE, p.coins) : 0;
  p.coins -= fine;
  return { who, kind, rest: target - p.pos, stopped: stop !== undefined, bump, bumped, loot, flashed, fine };
};
const potWith = move => s.pot + (move?.fine ?? 0);   // the fine for speeding goes into the kitty
const diceCount = z => z.move.kind === "question" && z.buff.two ? 2 : 1;
const rollDie = () => {
  if (s.phase !== "ready-to-roll") return;
  clearTimeout(turnTimer);
  const { who, kind } = s.move, sp = structuredClone(s.players), before = sp.map(p => p.pos), me = sp[who], buff = kind === "question" ? s.buff : {};
  const dice = Array.from({ length: diceCount(s) }, () => buff.loaded ? LOADED_MIN + random(7 - LOADED_MIN) : 1 + random(6)), bust = !!buff.gamble && dice[0] < GAMBLE_MIN;
  const moo = !bust && s.pets[0].who === who && random(2) === 0, multiplier = kind === "duel" ? EVENTS[s.ev].multiplier : bust ? 1 : buff.gamble ? GAMBLE_FACTOR : buff.double ? 2 : 1;
  const parts = moo ? [...dice, CROC_BONUS] : dice, sum = parts.reduce((a, b) => a + b, 0);
  let n = bust ? 1 : sum * multiplier, extras = [bust && "verzockt", parts.length > 1 && parts.join(" + "), multiplier > 1 && (multiplier > 2 ? "dreifach" : "doppelt"), me.slowed && "halbiert"].filter(Boolean).join(", ");
  if (me.slowed) { n = Math.ceil(n / 2); me.slowed = false; }
  if (s.big && kind === "question") { n += TAILWIND; extras = [extras, `+${TAILWIND} Rückenwind`].filter(Boolean).join(", "); }
  const found = s.pets[1].who === who && random(2) === 0;
  if (found) me.coins += GUNTHER_FIND;
  const info = `${me.name} läuft ${n} ${n === 1 ? "Feld" : "Felder"} vor`, move = advance(sp, who, n, kind, !!buff.bump);
  commit({ phase: "roll", dice, moo, found, info: (moo ? `${PETS[0].who} gibt +${CROC_BONUS}! ` : "") + (found ? `${PETS[1].who} findet ${GUNTHER_FIND} Münzen! ` : "") + info + (extras ? ` (${extras})` : ""), before, players: sp, move, pot: potWith(move), buff: {} });
};
// Each food exists only once per game. Whoever carries it has bought it before the others.
const foodOwner = (z, b) => z.players.findIndex(p => p.food[b]);
// A blue field always pays its coins first. Shop, pet or coin duel come after that.
const coinField = () => {
  const l = s.move, sp = structuredClone(s.players), p = sp[l.who];
  if (l.kind !== "question" || l.rest || l.paid || p.pos >= GOAL || fieldKind(p.pos) !== "blue") return false;
  p.coins += BLUE_COINS; commit({ phase: "field", kind: "blue", delta: BLUE_COINS, players: sp, move: { ...l, paid: true } });
  return true;
};
const afterField = () => s.kind === "blue" ? afterMove() : nextTurn();
const afterMove = () => {
  if (coinField()) return;
  const p = s.players[s.move.who], pet = s.pets.findIndex(b => b.who < 0 && b.field === p.pos);
  if (p.pos >= GOAL || !s.move.stopped) arrived();
  else if (pet >= 0) commit({ phase: "pet", pet });
  else {
    const foods = [0, 1].filter(b => s.pets[b].who < 0 && s.pets[b].shop === p.pos && foodOwner(s, b) < 0);
    const all = CARDS.map((_, i) => i), goods = shuffle(all.filter(i => !CARDS[i].rare)).slice(0, 3 - foods.length);
    if (Math.random() < VODKA_CHANCE) goods[random(goods.length)] = all.find(i => CARDS[i].rare);
    commit({ phase: "shop", foods, goods });
  }
};
const feed = yes => {
  if (s.phase !== "pet") return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), pets = structuredClone(s.pets), t = s.pet, who = s.move.who, p = sp[who];
  if (!yes) return afterShop(sp);
  if (!p.food[t]) return;
  p.food[t] = false; pets[t].who = who;
  commit({ phase: "fed", pets, players: sp });
};
const afterShop = sp => {   // walk the remaining steps after shopping
  const { who, kind, rest, bump } = s.move, before = sp.map(p => p.pos);
  if (!rest) return arrived(sp);
  const move = advance(sp, who, rest, kind, bump);
  commit({ phase: "move", before, players: sp, move, pot: potWith(move) });
};
// Train, tax office, wheel and kitty work after every walk, all other fields only after a category question
const arrived = (next = s.players) => {
  const sp = structuredClone(next), p = sp[s.move.who], fieldType = fieldKind(p.pos);
  if (sp.some(p => p.pos >= GOAL)) return nextTurn(sp);
  if (s.move.kind !== "question") return SPECIALS[fieldType] ? startSpecial(sp, fieldType) : afterWalk(sp);
  const meeting = activePlayers(sp).filter(i => sp[i].pos === p.pos && sp[i].coins > 0);   // coin duel as soon as at least two on the field have coins
  if (p.pos && meeting.length > 1 && meeting.includes(s.turn)) return commit({ phase: "card", ev: COIN_DUEL, duelists: meeting, stakes: sp.map((p, i) => meeting.includes(i) ? Math.min(STAKE, p.coins) : 0), estimate: null, players: sp });
  if (fieldType === "green") { const deck = EVENTS.flatMap((e, i) => !e.canUse || activePlayers(sp).every(w => e.canUse(sp[w], others(sp, w).map(i => sp[i]))) ? Array(e.weight).fill(i) : []); return commit({ phase: "card", duelists: activePlayers(sp), ev: deck[random(deck.length)], players: sp, ...(estimateDue() ? drawEstimate() : { estimate: null }) }); }
  if (SPECIALS[fieldType]) return startSpecial(sp, fieldType);
  if (fieldType === "course") return commit({ phase: "card", ev: REGISTRATION, duelists: activePlayers(sp), estimate: null, players: sp });
  if (fieldType === "blue") return nextTurn(sp);   // coinField has already paid the coins
  const delta = -Math.min(RED_COINS, p.coins);
  p.coins += delta; commit({ phase: "field", kind: fieldType, delta, pot: s.pot - delta, players: sp });
};
// A card moves the player before the question, so the turn goes on. In front of the gate the hard question only comes with the next turn.
const afterWalk = (sp = s.players) => s.move.kind === "card" && sp[s.turn].pos < GATE ? commit({ phase: "choose", players: sp }) : nextTurn(sp);
// Special fields: first the window shows what was drawn, then settle() lets it take effect
const specialTurn = (z, sp, victim = z.victim) => ({ sp, who: z.move.who, rivals: others(sp, z.move.who), victim, pot: z.pot });
const startSpecial = (sp, kind) => {
  const all = SPECIALS[kind].outcomes, { who } = s.move, rivals = others(sp, who).filter(i => sp[i].pos !== sp[who].pos), victim = rivals.length ? rivals[random(rivals.length)] : -1;
  const deck = all.flatMap((o, i) => !o.canUse || o.canUse(specialTurn(s, sp, victim)) ? Array(o.weight).fill(i) : []);
  commit({ phase: "special", kind, outcome: deck[random(deck.length)], victim, players: sp });
};
const settle = () => {
  const sp = structuredClone(s.players), before = sp.map(p => p.pos), t = specialTurn(s, sp);
  let info = SPECIALS[s.kind].outcomes[s.outcome].run(t);
  info += refundFood(sp, s.pets);
  commit({ phase: "settled", info, before, gains: sp.map((p, i) => p.coins - s.players[i].coins), pot: t.pot, players: sp });
};
// After swapping places or a train ride a pet can lie behind a player. Then the money for its food is paid back.
const refundFood = (sp, pets) => {
  let info = "";
  sp.forEach(p => p.food.forEach((has, b) => { if (has && p.pos >= pets[b].field) { p.food[b] = false; p.coins += PETS[b].food.price; info += ` und bekommt ${PETS[b].food.price} Münzen für das Futter zurück`; } }));
  return info;
};
const vodkaMove = () => {   // vodka: fixed steps instead of a roll
  const sp = structuredClone(s.players), before = sp.map(p => p.pos);
  const move = advance(sp, s.turn, VODKA_STEPS, "question");
  commit({ phase: "move", before, players: sp, move, pot: potWith(move), buff: {} });
};
const passGate = () => {
  const sp = structuredClone(s.players), before = sp.map(p => p.pos);
  sp[s.turn].pos = GOAL;
  commit({ phase: "move", before, players: sp, move: { who: s.turn, kind: "gate", rest: 0, stopped: false } });
};
const buy = k => {   // k = null: buy nothing
  if (s.phase !== "shop") return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), p = sp[s.move.who];
  if (k === null) return afterShop(sp);
  if (typeof k === "string") {   // "f0", "f1": food for a pet
    const b = +k[1], f = PETS[b].food;
    if (!s.foods.includes(b) || p.coins < f.price) return;
    p.coins -= f.price; p.food[b] = true; beep(880, 1175);
    return afterShop(sp);
  }
  if (p.coins < CARDS[k].price || p.cards.length >= MAX_CARDS) return;
  p.coins -= CARDS[k].price; p.cards.push(k); beep(880, 1175);
  afterShop(sp);
};
// Rivals the card would affect right now, the frontmost first
const victimsFor = (z, k) => others(z.players, z.turn).filter(i => !CARDS[k].canUse || CARDS[k].canUse(z.players[z.turn], z.players[i])).sort((a, b) => z.players[b].pos - z.players[a].pos);
const usable = (z, slot) => { const k = z.players[z.turn].cards[slot]; return k !== undefined && victimsFor(z, k).length > 0; };
const playCard = (slot, victim) => {
  if (s.phase !== "choose" || s.used || !usable(s, slot)) return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), before = sp.map(p => p.pos), buff = { ...s.buff }, [k] = sp[s.turn].cards.splice(slot, 1);
  if (k === undefined) return;
  if (CARDS[k].whom && !sp[victim]) victim = victimsFor(s, k)[0];
  const blocked = !!CARDS[k].whom && !!sp[victim].shield;   // the matcha latte takes the hit
  if (blocked) sp[victim].shield = false; else CARDS[k].run(sp[s.turn], sp[victim], buff);
  const move = CARDS[k].move ? advance(sp, s.turn, CARDS[k].move, "card") : null;
  commit({ phase: "play-card", card: k, blocked, victim: CARDS[k].whom ? victim : -1, move, pot: potWith(move), players: sp, before, buff, used: true });
};
const nextTurn = (sp = s.players) => {
  const w = sp.findIndex(p => p.pos >= GOAL);
  if (w >= 0) commit({ phase: "end", winner: w, players: sp });
  // The estimate round comes between two turns, afterwards the next player continues as usual
  else if (!s.between && estimateDue()) commit({ phase: "card", ev: ESTIMATE_ROUND, duelists: activePlayers(sp), turn: nextPlayer(sp, s.turn), between: true, buff: {}, used: false, players: sp, ...drawEstimate() });
  else startTurn(sp, s.between && activePlayers(sp).includes(s.turn) ? s.turn : nextPlayer(sp, s.turn));
};
// The delayed train, the broken website and the jumps from the maths card act before the player may do anything
const startTurn = (players, turn) => {
  const sp = structuredClone(players), p = sp[turn], late = !!p.late, down = late || (!!p.website && Math.random() < WEBSITE_DOWN);
  const fresh = { turn, between: false, estimate: null, offer: offerCategories(), buff: p.website && !down ? { slow: true } : {}, used: false, players: sp };
  p.website = p.late = false; p.skipped = down;   // whoever has just missed a turn cannot be hit again before the next one
  if (down) return commit({ ...fresh, phase: "skip", late });
  if (!p.leaps || p.pos >= GATE) return commit({ ...fresh, phase: "choose" });
  const before = sp.map(p => p.pos), move = { ...advance(sp, turn, LEAP_FIELDS, "card"), leap: true };
  p.leaps--; commit({ ...fresh, phase: "move", before, move, pot: potWith(move) });
};

// ---------- Duel on green fields: everybody answers at the same time ----------
// Everybody measures their own answer time from the moment the question appears. The player whose turn it is evaluates.
// z.duelists = who takes part. In a coin duel only the players on the shared field, otherwise everybody.
let duel = null, answers = [], duelTimers = [];
const stopDuel = () => { duelTimers.forEach(clearTimeout); duelTimers = []; duel = null; };
const duelLater = (f, ms) => { const d = duel; duelTimers.push(setTimeout(() => d && d === duel && s === d.z && f(), ms)); };
const mayAnswer = i => session.mode === "local" || (session.mode === "bot" ? i === 0 : i === session.me);
const allDone = () => duel.z.duelists.every(i => duel.a[i] || isAbsent(i));
const duelGuess = (i, guess, ms) => {
  if (!duel || !duel.active || duel.a[i]) return;
  if (duel.wrong && guess) return wrongCourse(i, guess);
  duel.a[i] = { guess, ms: ms ?? performance.now() - duel.t0 };
  const field = document.querySelector(`.side[data-i="${i}"]`);
  if (field && mayAnswer(i)) { field.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (+b.dataset.a === guess) b.classList.add(guess ? "no" : "ok"); }); field.querySelector(".status").textContent = guess ? "Falsch, 0 Punkte" : duel.wrong ? "Angemeldet!" : "Richtig!"; guess ? beep(300, 220) : beep(660, 880); }
  if (mayAnswer(i)) { const before = readStore(sessionStorage, "qp-guesses"); writeStore(sessionStorage, "qp-guesses", { n: duel.z.n, a: { ...(before?.n === duel.z.n ? before.a : {}), [i]: duel.a[i] } }); }   // stays valid after a reload
  if (session.mode === "online" && i === session.me) Net.answer({ n: duel.z.n, guess, ms: duel.a[i].ms });
  if (!controls(duel.z)) return;
  if (allDone()) evaluate();
  else if (guess === 0) session.mode === "online" ? duelLater(evaluate, 1300) : evaluate();   // online, wait a moment in case somebody else was faster
};
// Course registration: a wrong course does not end the round, but it stays crossed out and the list is locked for a moment. Only the player's own browser knows about it.
const wrongCourse = (i, row) => {
  const d = duel, now = performance.now(); if (now < d.lock[i] || d.wrong[i].includes(row)) return;
  d.wrong[i].push(row); d.lock[i] = now + COURSE_LOCK * 1000;
  const field = document.querySelector(`.side[data-i="${i}"]`); if (!field) return;
  const status = field.querySelector(".status"), rows = field.querySelectorAll("[data-a]");
  beep(300, 220); status.textContent = `Falscher Kurs! ${COURSE_LOCK} Sekunden gesperrt`; field.classList.add("locked");
  rows.forEach(b => { b.disabled = true; if (+b.dataset.a === row) b.classList.add("no"); });
  duelLater(() => { if (d.a[i]) return; status.textContent = "Weiter geht’s!"; field.classList.remove("locked"); rows.forEach(b => { b.disabled = d.wrong[i].includes(+b.dataset.a); }); }, COURSE_LOCK * 1000);
};
const checkRivals = () => {   // take over answers that have arrived from the others
  for (const i of duel ? others(duel.z.players, session.me) : []) {
    const g = answers[i];
    if (!duel || !duel.z.duelists.includes(i) || duel.a[i] || !g || g.n !== duel.z.n || !Number.isInteger(g.guess) || !Number.isFinite(g.ms)) continue;
    if (duel.estimate) { if (g.guess >= -1 && g.guess < 1e9) estimateGuess(i, g.guess, g.ms); }
    else if (duel.active && g.guess >= 0 && g.guess < (duel.wrong ? 1 : 4)) duelGuess(i, g.guess, g.ms);
  }
};
// Whoever may walk after the duel rolls. That is impossible at the gate, where they get coins instead.
const duelRolls = (z, w) => w >= 0 && !!EVENTS[z.ev].roll && z.players[w].pos < GATE;
const duelReward = (z, w, sp) => {
  const e = EVENTS[z.ev];
  if (duelRolls(z, w)) return "darf würfeln";
  if (e.roll) { sp[w].coins += CONSOLATION; return `steht an der Barriere und bekommt ${CONSOLATION} Münzen`; }
  const l = z.duelists.filter(i => i !== w && !sp[i].out && !hasLeft[i]);
  if (!l.length) return "gewinnt";
  return e.run(sp[w], l.map(i => sp[i]), l.map(i => z.stakes[i])) + refundFood(sp, z.pets);
};
const evaluate = () => {
  const a = duel.a, z = duel.z, correct = z.duelists.filter(i => a[i]?.guess === 0).sort((x, y) => a[x].ms - a[y].ms);
  const w = correct[0] ?? -1, sp = structuredClone(z.players), before = sp.map(p => p.pos);
  const info = w < 0 ? "" : duelReward(z, w, sp);
  stopDuel();
  commit({ phase: "duel-end", winner: w, info, before, players: sp, ms: w < 0 ? 0 : Math.round(a[w].ms) });
};

// ---------- Estimates: everybody enters a number, the closest one wins ----------
const ESTIMATE_TIME = 30;
const numberText = (n, q) => `${q.unit === "Jahr" ? n : n.toLocaleString("de-DE")}${q.unit === "Jahr" ? "" : " " + q.unit}`;
const estimateGuess = (i, guess, ms) => {   // guess -1: nothing entered
  if (!duel?.estimate || duel.a[i]) return;
  duel.a[i] = { guess, ms: ms ?? performance.now() - duel.t0 };
  if (session.mode === "online" && i === session.me) Net.answer({ n: duel.z.n, guess, ms: duel.a[i].ms });
  if (mayAnswer(i)) { beep(660, 880); duel.pad = null; clearTimeout(duel.timer); }
  if (controls(duel.z) && allDone()) return evaluateEstimates();
  if (!mayAnswer(i)) return;
  if (session.mode === "local") askReady(1 - i);
  else modal(`<h2>${esc(ESTIMATES[duel.z.estimate].f)}</h2><p class="big">Deine Schätzung: ${guess < 0 ? "keine" : numberText(guess, ESTIMATES[duel.z.estimate])}</p><p class="waiting">${duel.z.duelists.length > 2 ? "Die anderen schätzen noch" : `${esc(duel.z.players[duel.z.duelists.find(k => k !== i)].name)} schätzt noch`}</p>`, "win");
};
const evaluateEstimates = () => {
  const { z, a } = duel, truth = ESTIMATES[z.estimate].number, guesses = z.players.map((_, i) => a[i]?.guess ?? -1), distance = i => Math.abs(guesses[i] - truth);
  const w = z.duelists.filter(i => guesses[i] >= 0).sort((x, y) => distance(x) - distance(y) || a[x].ms - a[y].ms)[0] ?? -1, sp = structuredClone(z.players), before = sp.map(p => p.pos);
  const info = w < 0 ? "" : duelReward(z, w, sp);
  stopDuel();
  commit({ phase: "duel-end", winner: w, info, before, players: sp, guesses });
};
// On a shared device both estimate one after the other so nobody can peek
const askReady = i => {
  const d = duel, z = d.z;
  modal(`<p class="big">${esc(z.players[i].name)} schätzt</p><p>${esc(z.players[1 - i].name)}, bitte kurz wegschauen.</p><button type="button" class="go" id="ready">Ich bin bereit</button>`, "win");
  $("ready").onclick = () => d === duel && showNumberPad(i); $("ready").focus({ preventScroll: true });
};
const showNumberPad = i => {
  const d = duel, z = d.z, q = ESTIMATES[z.estimate];
  let typed = "";
  const render = () => { $("guess").textContent = typed ? numberText(+typed, q) : q.unit === "Jahr" ? "Jahr eingeben" : `… ${q.unit}`; $("guess").classList.toggle("empty", !typed); $("estimate-ok").disabled = !typed; };
  const m = modal(`<div class="qhead" style="--c:${COLORS[i]};--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${esc(z.players[i].name)}</span></div><h2>${esc(q.f)}</h2><output id="guess"></output>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-z="${n}">${n}</button>`).join("")}<button type="button" data-z="back" aria-label="Letzte Ziffer löschen">←</button><button type="button" data-z="0">0</button><button type="button" class="go" id="estimate-ok">OK</button></div><div class="time" aria-hidden="true"><i id="time-bar"></i></div>`, "estimate");
  const press = t => { if (d !== duel || d.a[i]) return; if (t === "ok") { if (typed) estimateGuess(i, +typed); return; } typed = t === "back" ? typed.slice(0, -1) : typed.length < 7 ? String(+(typed + t)) : typed; if (typed === "0" && t === "back") typed = ""; render(); };
  m.querySelectorAll("[data-z]").forEach(b => b.onclick = () => press(b.dataset.z)); $("estimate-ok").onclick = () => press("ok");
  $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ESTIMATE_TIME * 1000, fill: "forwards" });
  d.pad = press; d.t0 = performance.now(); render();
  d.timer = setTimeout(() => d === duel && !d.a[i] && estimateGuess(i, typed ? +typed : -1), ESTIMATE_TIME * 1000); duelTimers.push(d.timer);
};
const showEstimate = z => {
  stopDuel(); duel = { z, a: z.players.map(() => null), active: false, t0: 0, estimate: true };
  if (session.mode === "local") return askReady(z.turn);
  const me = session.mode === "bot" ? 0 : session.me, q = ESTIMATES[z.estimate];
  showNumberPad(me);
  if (session.mode === "bot") duelLater(() => { const spread = Math.random() + Math.random() + Math.random() - 1.5; estimateGuess(1, Math.max(0, Math.round(q.unit === "Jahr" ? q.number + spread * 60 : q.number * Math.exp(spread * .7))), 9000); }, 4000 + random(6000));
  else { if (controls(z)) duelLater(evaluateEstimates, ESTIMATE_TIME * 1000 + 2500); checkRivals(); }
};
addEventListener("keydown", e => {
  if (!duel?.pad || e.ctrlKey || e.metaKey) return;
  const t = /^\d$/.test(e.key) ? e.key : { Backspace: "back", Enter: "ok" }[e.key];
  if (t) { e.preventDefault(); duel.pad(t); }
});
const KEYS = [["q", "w", "a", "s"], ["o", "p", "k", "l"]], COURSE_KEYS = [["q", "w", "e", "r", "a", "s", "d", "f"], ["u", "i", "o", "p", "h", "j", "k", "l"]];
addEventListener("keydown", e => {
  if (!duel?.active || session.mode !== "local" || e.repeat || e.ctrlKey || e.metaKey) return;
  (duel.wrong ? COURSE_KEYS : KEYS).forEach((t, i) => { const n = t.indexOf(e.key.toLowerCase()); if (n >= 0 && !(duel.wrong && performance.now() < duel.lock[i])) duelGuess(i, duel.z.ord[n]); });
});
const courseHtml = ([number, k, v]) => `<b>${esc(number)}</b><span>${esc(COURSES[k][v])}</span>`;
const wantedHtml = (z, place = "Nur noch 1 Platz frei") => `<div class="wanted"><small>${place}</small><p>${courseHtml(z.rows[0])}</p></div>`;
const courseSide = (z, i) => `<section class="side" data-i="${i}" style="--c:${COLORS[i]}"><div class="qhead"><b class="who">${esc(z.players[i].name)}</b><span class="status" role="status">Schnell anmelden!</span></div>${wantedHtml(z)}
    <div class="courses">${z.ord.map((o, n) => `<button type="button" data-a="${o}">${session.mode === "local" ? `<kbd>${COURSE_KEYS[i][n].toUpperCase()}</kbd>` : ""}${courseHtml(z.rows[o])}</button>`).join("")}</div></section>`;
const side = (z, i) => {
  const q = category(z.f[0]).questions[z.f[1]];
  return `<section class="side" data-i="${i}" style="--c:${COLORS[i]}"><div class="qhead"><b class="who">${esc(z.players[i].name)}</b><span class="status" role="status"></span></div><h2>${esc(q.f)}</h2>
    <div class="ans">${z.ord.map((o, n) => `<button type="button" data-a="${o}">${session.mode === "local" ? `<kbd>${KEYS[i][n].toUpperCase()}</kbd>` : ""}${esc(q.a[o])}</button>`).join("")}</div></section>`;
};
// Players who are not part of a coin duel watch
const spectatorHtml = (z, pair) => { const q = category(z.f[0]).questions[z.f[1]]; return `<div class="qhead"><b class="who">${pair}</b><span>Du siehst zu</span></div><h2>${esc(q.f)}</h2><div class="ans">${z.ord.map(o => `<button type="button" disabled>${esc(q.a[o])}</button>`).join("")}</div>`; };
const showDuel = z => {
  stopDuel(); duel = { z, a: z.players.map(() => null), active: false, t0: 0 };
  const course = z.ev === REGISTRATION, seconds = course ? COURSE_TIME : ANSWER_TIME; if (course) Object.assign(duel, { wrong: z.players.map(() => []), lock: z.players.map(() => 0) });
  const who = z.duelists.filter(mayAnswer), e = EVENTS[z.ev], pair = z.duelists.map(i => esc(z.players[i].name)).join(" gegen ");
  const number = n => { modal(`<p class="big">${e.name}</p><p class="count">${n}</p>${course ? wantedHtml(z, "Merk dir diesen Kurs") : ""}<p>${course ? "Gleich öffnet die Anmeldung. Sei zuerst drin!" : who.length > 1 ? "Beide antworten gleichzeitig!" : !who.length ? pair : z.duelists.length > 2 ? "Sei schneller als die anderen!" : isCrowd(z) ? `Sei schneller als ${esc(z.players[z.duelists.find(i => i !== who[0])].name)}!` : "Sei schneller als dein Gegner!"}</p>`, "win"); beep(440); };
  number(3); duelLater(() => number(2), 1000); duelLater(() => number(1), 2000);
  duelLater(() => {
    beep(880);
    const m = modal(`${who.length ? who.map(i => (course ? courseSide : side)(z, i)).join("") : course ? wantedHtml(z) : spectatorHtml(z, pair)}<div class="time" aria-hidden="true"><i id="time-bar"></i></div>`, `${who.length > 1 ? "duo" : ""} ${course ? "portal" : ""}`);
    $("modal").classList.toggle("full", who.length > 1 || course);
    $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: seconds * 1000, fill: "forwards" });
    m.querySelectorAll(".side").forEach(f => f.querySelectorAll("[data-a]").forEach(b => b.onpointerdown = b.onclick = () => duelGuess(+f.dataset.i, +b.dataset.a)));
    duel.active = true; duel.t0 = performance.now();
    if (session.mode === "bot") duelLater(() => duelGuess(1, course || Math.random() < .55 ? 0 : 1 + random(3)), 3500 + random(6000));
    if (controls(z)) duelLater(evaluate, seconds * 1000 + (session.mode === "online" ? 1800 : 0));
    const before = readStore(sessionStorage, "qp-guesses"); if (before?.n === z.n) who.forEach(i => before.a[i] && duelGuess(i, before.a[i].guess, before.a[i].ms));
    checkRivals();
  }, 3000);
};

// ---------- Display ----------
let toastTimer;
const toast = t => { $("toast").textContent = t; $("toast").classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600); };
// Whom the tax office keeps an eye on: the richest player. Among equals whoever's turn it is, otherwise the first one.
const richest = z => { const all = activePlayers(z.players), most = Math.max(...all.map(i => z.players[i].coins)), rich = all.filter(i => z.players[i].coins === most); return rich.includes(z.turn) ? z.turn : rich[0] ?? -1; };
// Every player has a student card: name on the coloured band, passport photo, coins and the way that is left
const hud = (z, before) => {
  Board.watch(richest(z)); Board.setPot(z.pot);
  $("pot").innerHTML = `${spotIcon("pot")}${z.pot}`; $("pot").hidden = false;
  $("hud").classList.toggle("crowd", isCrowd(z)); $("hud").classList.toggle("many", activePlayers(z.players).length > 4);
  const current = ["roll", "move"].includes(z.phase) ? z.move.who : actor(z);   // after a duel somebody else may walk than the player whose turn it is
  $("hud").innerHTML = z.players.map((p, i) => { if (p.out || hasLeft[i]) return ""; const at = before ? before[i] : p.pos, rest = fieldsLeft(at); const on = current === i && z.phase !== "end"; return `<div class="pl ${on ? "on" : ""} ${awaySince[i] ? "away" : ""}" style="--c:${COLORS[i]}"><div class="band"><b>${esc(p.name)}</b>${on && !["duel", "duel-end"].includes(z.phase) ? "<em>dran</em>" : `<small>Studi-Ausweis</small>`}</div><div class="photo">${Board.portrait(p.fig)}</div><div class="data"><span>${COIN}<strong>${p.coins}</strong> ${awaySince[i] ? `<span class="offline">offline</span>` : at === GATE ? "Barriere" : rest ? `noch ${rest}<span class="long"> Felder</span>` : "im Ziel"}</span>${p.cards.length || p.slowed || p.leaps || p.website || p.late || p.shield || p.food.some(Boolean) || z.pets.some(b => b.who === i) ? `<div class="minis">${PETS.map((b, n) => (z.pets[n].who === i ? `<i class="pet" title="${b.who} folgt ${esc(p.name)}">${Board.petFace[n]}</i>` : "") + (p.food[n] ? `<i style="--k:${b.food.color}" title="${b.food.name}">${iconSvg(b.food.icon)}</i>` : "")).join("")}${p.cards.map(k => `<i style="--k:${CARDS[k].color}" title="${CARDS[k].name}">${iconSvg(CARDS[k].icon)}</i>`).join("")}${p.slowed ? "<em>klebt fest</em>" : ""}${p.leaps ? `<em>Mathe ×${p.leaps}</em>` : ""}${p.website ? "<em>lädt …</em>" : ""}${p.late ? "<em>+60 min</em>" : ""}${p.shield ? "<em>Matcha</em>" : ""}</div>` : ""}</div></div>`; }).join("");
};
const dieSvg = n => { const p = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n]; return `<svg viewBox="0 0 100 100" role="img" aria-label="Würfel zeigt ${n}"><rect x="5" y="8" width="90" height="90" rx="20" fill="#cbb98c" stroke="#2b2230" stroke-width="5"/><rect x="5" y="3" width="90" height="90" rx="20" fill="#fffdf4" stroke="#2b2230" stroke-width="5"/>${p.map(i => `<circle cx="${26 + (i % 3) * 24}" cy="${24 + Math.floor(i / 3) * 24}" r="8.5" fill="${n === 1 ? "#d14b4b" : "#2b2230"}"/>`).join("")}</svg>`; };
const cardHtml = (k, extra = "") => `<div class="play-card ${k.rare ? "rare" : ""}" style="--k:${k.color || "#1f5a43"}">${k.art || iconSvg(k.icon)}<b>${k.name.replace("ersatz", "&shy;ersatz")}</b><p>${k.text}</p>${extra}</div>`;
const modal = (html, className = "") => { const m = $("modal"); m.classList.remove("full"); m.hidden = !html; m.innerHTML = html ? `<div class="card ${className}" role="dialog" aria-modal="true">${html}</div>` : ""; return m; };
const turnName = z => esc(z.players[z.turn].name);

// "Zuerst richtig" does not fit estimates
const eventText = z => { const e = EVENTS[z.ev], v = isCrowd(z), t = (v && e.many || e.text) + (e.roll && activePlayers(z.players).some(i => z.players[i].pos >= GATE) ? ` Wer an der Barriere steht, bekommt stattdessen ${CONSOLATION} Münzen.` : ""); return z.estimate === null ? t : t.replace("Wer zuerst richtig antwortet", v ? "Alle schätzen. Wer am nächsten dran ist" : "Beide schätzen. Wer näher dran ist").replace("Antwortet der Hintere zuerst richtig", "Beide schätzen. Liegt der Hintere näher dran"); };
const estimateHtml = z => {
  const q = ESTIMATES[z.estimate];
  return `<div class="qhead" style="--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${EVENTS[z.ev].name}</span></div><h2>${esc(q.f)}</h2><p class="truth">${numberText(q.number, q)}</p>
    <div class="guesses">${z.duelists.map(i => [z.players[i], i]).map(([p, i]) => `<div class="${z.winner === i ? "won" : ""}" style="--c:${COLORS[i]}"><b>${esc(p.name)}</b><strong>${z.guesses[i] < 0 ? "keine Schätzung" : numberText(z.guesses[i], q)}</strong><span>${z.guesses[i] < 0 ? "" : z.guesses[i] === q.number ? "genau richtig!" : `${numberText(Math.abs(z.guesses[i] - q.number), q.unit === "Jahr" ? { unit: "Jahre" } : q)} daneben`}</span></div>`).join("")}</div>
    <p class="res">${z.winner < 0 ? "Niemand hat geschätzt" : `${esc(z.players[z.winner].name)} liegt ${z.duelists.length > 2 ? "am nächsten" : "näher"} dran und ${esc(z.info)}`}</p>`;
};
const registrationHtml = z => `<div class="qhead" style="--k:#2e7f96"><span class="tag">Uni-Portal</span><span class="who">${EVENTS[z.ev].name}</span></div>
  ${wantedHtml(z, z.winner < 0 ? "Zeit abgelaufen" : "Kurs voll")}<p class="big res" style="color:var(--${z.winner < 0 ? "bad" : "ok"})">${z.winner < 0 ? "Alle landen auf der Warteliste" : `${esc(z.players[z.winner].name)} ist drin und ${esc(z.info)}`}</p>
  ${z.winner < 0 ? "" : `<p>Angemeldet nach ${(z.ms / 1000).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Sekunden. ${z.duelists.length > 2 ? "Die anderen stehen" : `${esc(z.players[z.duelists.find(i => i !== z.winner)]?.name ?? "Niemand")} steht`} auf der Warteliste.</p>`}`;
const questionHtml = z => {
  const k = category(z.f[0]), q = k.questions[z.f[1]], done = z.phase !== "question", tips = !done && mayTip(z) && !isMe(z);
  return `<div class="qhead" style="--c:${COLORS[z.turn]};--k:${k.color}"><span class="tag">${esc(k.name)}</span><span class="who">${z.phase === "duel-end" ? EVENTS[z.ev].name : z.second ? "Zweite Chance!" : `${turnName(z)} antwortet`}</span></div>
  <h2 id="question-text">${esc(q.f)}</h2>
  ${done ? `<p class="big res" style="color:var(--${(z.phase === "duel-end" ? z.winner >= 0 : z.guess === 0) ? "ok" : "bad"})">${z.phase === "duel-end" ? (z.winner < 0 ? "Niemand hatte recht" : `${esc(z.players[z.winner].name)} ${esc(z.info.slice(0, 110))}`) : z.guess === 0 ? (z.f[0] === CATEGORIES.length ? "Richtig! Der Weg ins Ziel ist frei" : z.buff.vodka ? `Richtig! ${VODKA_STEPS} Felder vor` : "Richtig! Du darfst würfeln") : z.guess < 0 ? "Zeit abgelaufen" : "Leider falsch"}</p>`
    : `<div class="time" aria-hidden="true"><i id="time-bar"></i></div>`}
  <div class="ans">${z.ord.map(i => `<button type="button" data-a="${i}" class="${done ? (i === 0 ? "ok" : z.phase === "result" && i === z.guess ? "no" : "") : ""}" ${done || !(isMe(z) || tips) || z.removed.includes(i) ? "disabled" : ""} ${!done && z.removed.includes(i) ? `style="visibility:hidden"` : ""}>${esc(q.a[i])}</button>`).join("")}</div>
  ${tips ? `<p class="note tip" id="tip-note">Rate mit! Der schnellste richtige Tipp bekommt ${coinText(TIP_COINS)}.</p>` : z.phase === "result" && z.tip >= 0 ? `<p class="note tip">${esc(z.players[z.tip].name)} hat am schnellsten richtig mitgeraten: +${coinText(TIP_COINS)}</p>` : ""}`;
};

// What a dice card does to the coming roll, "" without one
const rollNote = z => z.buff.two ? "Kong Strong: Zwei Würfel, beide zählen!" : z.buff.loaded ? `Nougat Crossong: Es fällt mindestens eine ${LOADED_MIN}!` : z.buff.gamble ? `Pudding mit Gabel: Ab einer ${GAMBLE_MIN} dreifach, darunter nur 1 Feld!` : z.buff.double ? "Doppel-Wumms: Der Wurf zählt doppelt!" : "";
let shownId = 0;   // n of the state this browser itself continues
const show = async (z, g) => {
  clearTimeout(turnTimer); stopDuel(); shownId = controls(z) ? z.n : 0;
  const me = isMe(z), name = esc(z.players[["roll", "move"].includes(z.phase) ? z.move.who : actor(z)].name), moving = ["slide", "roll", "move", "settled", "duel-end", "play-card"].includes(z.phase), before = moving ? z.before : z.players.map(p => p.pos);
  const bot = session.mode === "bot" && !me, standIn = session.mode === "online" && !me && controls(z), later = (f, ms) => { turnTimer = setTimeout(() => g === generation && s === z && f(), ms); };
  const moveAll = async () => {   // move figures from the old to the new position
    for (const i of z.players.map((_, i) => i).sort((a, b) => (b === z.move?.who) - (a === z.move?.who) || a - b)) if (z.before[i] !== z.players[i].pos) { Board.setFocus(i); Board.highlight(i); await pause(450); if (g !== generation) return; const caught = i === z.move?.who && z.move.flashed; await Board.walk(i, z.players[i].pos, () => beep(700)); if (g !== generation) return; if (caught) { Board.flash(); beep(1568, 1568, 392); Board.shout(i, z.move.fine ? `Geblitzt! −${z.move.fine}` : "Geblitzt!", "#a8242f"); $("dock").innerHTML = `<p class="big">Zu schnell am Blitzer: ${name} ${z.move.fine ? `zahlt ${z.move.fine} ${z.move.fine === 1 ? "Münze" : "Münzen"} Bußgeld` : "hat keine Münzen fürs Bußgeld"}</p>`; hud(z); await pause(1500); if (g !== generation) return; } }
    if (z.move?.loot && ["roll", "move", "play-card"].includes(z.phase)) { Board.shout(z.move.who, `${PETS[1].who} klaut ${z.move.loot}`, "#8a5c17"); beep(523, 392, 784); await pause(900); if (g !== generation) return; }
    if (z.move?.bumped?.length && ["roll", "move"].includes(z.phase)) { z.move.bumped.forEach(i => z.players[i] && Board.shout(i, "Rums! −2", "#a8242f")); beep(300, 180); await pause(900); if (g !== generation) return; }
    hud(z);
  };
  $("hud").hidden = $("dock").hidden = $("btn-menu").hidden = false;
  Board.setPositions(before, z.players.map((p, i) => p.out || !!hasLeft[i])); Board.setPets(z.pets.map((b, i) => ({ ...b, gone: foodOwner(z, i) >= 0 }))); Board.setGate(z.move?.kind === "gate" || z.phase === "end");
  hud(z, before);
  const risk = ["choose", "question"].includes(z.phase) && !z.buff.chance && slideFor(z.players, z.turn), warning = risk ? `<p class="slope">Rutschpartie: Falsch heißt ${risk.fields} ${risk.fields === 1 ? "Feld" : "Felder"} zurück${risk.coins ? ` und ${risk.coins} ${risk.coins === 1 ? "Münze" : "Münzen"} an ${esc(z.players[risk.to].name)}` : ""}</p>` : "";
  const ahead = SPEED_FIELD - z.players[z.turn].pos, camera = ["choose", "question"].includes(z.phase) && ahead > 0 && ahead <= 6 ? `<p class="slope">Blitzer in ${ahead} ${ahead === 1 ? "Feld" : "Feldern"}: Vorbeilaufen kostet ${SPEED_FINE} Münzen, genau dort landen nichts</p>` : "";
  if (z.phase === "choose") {
    const atGate = z.players[z.turn].pos >= GATE;
    modal(""); Board.setFocus(z.turn);
    $("dock").innerHTML = `<p class="big">${session.mode === "local" || !me ? atGate ? `${name} steht vor der Barriere. Richtig heißt Sieg!` : `${name} wählt eine Kategorie` : atGate ? "Du stehst vor der Barriere. Richtig heißt Sieg!" : "Wähle deine Kategorie"}</p>${z.buff.slow ? `<p class="slope">Die Uni-Website lädt langsam: gleich nur ${SLOW_TIME} Sekunden Zeit</p>` : ""}${warning}${camera}<div class="cats ${atGate ? "single" : ""}">${atGate ? `<button type="button" class="cat" data-k="${CATEGORIES.length}" style="--k:${BARRIER.color}" ${me ? "" : "disabled"}>${iconSvg("M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3")}<span>Schwere Frage beantworten</span></button>` : z.offer.map(k => `<button type="button" class="cat" data-k="${k}" style="--k:${CATEGORIES[k].color}" ${me ? "" : "disabled"}>${icon(CATEGORIES[k])}<span>${esc(CATEGORIES[k].name)}</span></button>`).join("")}</div>${z.players[z.turn].cards.length && !z.used ? `<div class="hand"><span>Karte vorher einsetzen:</span>${z.players[z.turn].cards.map((k, i) => `<button type="button" data-h="${i}" style="--k:${CARDS[k].color}" ${me ? "" : "disabled"}>${iconSvg(CARDS[k].icon)}${CARDS[k].name}</button>`).join("")}</div>` : ""}`;
    $("dock").querySelectorAll("[data-h]").forEach(b => b.onclick = () => {
      if (!me || s !== z) return;
      const k = CARDS[z.players[z.turn].cards[+b.dataset.h]], works = usable(z, +b.dataset.h), choices = k.whom ? victimsFor(z, CARDS.indexOf(k)) : [];
      const m = modal(`${cardHtml(k)}${works ? "" : `<p>${k.otherwise}</p>`}${choices.length > 1 ? `<p>Wen soll es treffen?</p>` : ""}<div class="acts">${choices.length > 1 ? choices.map((i, n) => `<button type="button" class="go" ${n ? "" : `id="use-card"`} data-o="${i}" style="--s:${COLORS[i]};color:#fff">${esc(z.players[i].name)}</button>`).join("") : `<button type="button" class="go" id="use-card" data-o="${choices[0] ?? -1}" ${works ? "" : "disabled"}>Einsetzen</button>`}<button type="button" class="secondary" id="put-back">Aufheben</button></div>`, "win");
      m.querySelectorAll("[data-o]").forEach(o => o.onclick = () => s === z && playCard(+b.dataset.h, +o.dataset.o)); m.querySelector("#put-back").onclick = () => modal("");
    });
    $("dock").querySelectorAll(".cat").forEach(b => b.onclick = () => me && s === z && choose(+b.dataset.k));
    const cards = z.players[z.turn].cards.map((_, i) => i).filter(i => usable(z, i));
    if (bot) later(() => cards.length && !z.used && Math.random() < .7 ? playCard(cards[0]) : choose(atGate ? CATEGORIES.length : z.offer[random(3)]), 1500);
    if (standIn) { $("dock").querySelector(".big").innerHTML = `${name} ist nicht da, der Zug wird übersprungen`; later(nextTurn, 2000); }
  } else if (z.phase === "question") {
    $("dock").innerHTML = `<p class="big">${z.f[0] === CATEGORIES.length ? "Richtig öffnet die Barriere zum BAföG-Amt" : z.buff.vodka ? `Richtig heißt ${VODKA_STEPS} Felder vor` : z.buff.bump ? "Richtig heißt würfeln und rempeln" : rollNote(z) || "Richtige Antwort heißt würfeln"}</p>${z.buff.slow ? `<p class="slope">Die Uni-Website lädt langsam: nur ${SLOW_TIME} Sekunden Zeit</p>` : ""}${warning}${camera}`;
    const seconds = z.buff.slow ? SLOW_TIME : ANSWER_TIME, m = modal(questionHtml(z));
    $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: seconds * 1000, fill: "forwards" });
    m.querySelectorAll("[data-a]").forEach(b => b.onclick = () => me ? s === z && answer(+b.dataset.a) : mayTip(z) && sendTip(z, +b.dataset.a));
    if (mayTip(z) && !me) { if (tipShown.key !== tipKey(z)) tipShown = { key: tipKey(z), t0: performance.now() }; markTip(z); }
    if (bot) later(() => { const wrong = [1, 2, 3].filter(i => !z.removed.includes(i)); answer(Math.random() < (z.f[0] === CATEGORIES.length ? .45 : .62) + z.removed.length * .1 - (z.buff.slow ? .15 : 0) ? 0 : wrong[random(wrong.length)]); }, 2500 + random(6500));
    else if (controls(z)) later(() => answer(-1), standIn ? 2000 : seconds * 1000);
  } else if (z.phase === "result") {
    modal(questionHtml(z)); z.guess === 0 ? beep(523, 659, 784) : beep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.f[0] === CATEGORIES.length ? (z.guess === 0 ? "Die Barriere öffnet sich!" : "Die Barriere bleibt zu") : z.guess === 0 && z.buff.vodka ? `Der Vodka wirkt: ${name} läuft ${VODKA_STEPS} Felder vor` : z.guess === 0 ? `${name} darf würfeln` : `${name} bleibt stehen`}</p>`;
    await pause(z.guess === 0 ? 1400 : 2800); if (g !== generation) return;
    modal("");
    if (controls(z) && s === z) z.guess === 0 && z.f[0] === CATEGORIES.length ? passGate() : z.guess === 0 && z.buff.vodka ? vodkaMove() : z.guess === 0 ? commit({ phase: "ready-to-roll", move: { who: z.turn, kind: "question", rest: 0, stopped: false } }) : afterWrong();
  } else if (z.phase === "skip") {
    const k = CARDS.find(k => k.name === "Uni-Website");
    Board.setFocus(z.turn); beep(440, 330, 220);
    $("dock").innerHTML = `<p class="big">${name} setzt eine Runde aus</p>`;
    if (z.late) modal(`<div class="spot late">${spotArt(z, "train")}</div><h2>Immer noch +60 MIN</h2><p>${name} steht am Bahnsteig und setzt diesmal aus.</p>`, "win");
    else modal(cardHtml({ ...k, name: "Seite nicht erreichbar", text: `Wartungsarbeiten bis unbekannt. ${name} kommt nicht rein und setzt diesmal aus.` }), "win draw");
    await pause(2800); if (g !== generation) return;
    modal(""); if (controls(z) && s === z) nextTurn();
  } else if (z.phase === "slide") {
    const { fields, coins, to } = z.slide, amount = `${coins} ${coins === 1 ? "Münze" : "Münzen"}`;
    modal(""); beep(440, 370, 311, 262);
    $("dock").innerHTML = `<p class="big">Rutschpartie! ${name} rutscht ${fields} ${fields === 1 ? "Feld" : "Felder"} zurück${coins ? ` und verliert ${amount} an ${esc(z.players[to].name)}` : ""}</p>`;
    await moveAll(); if (g !== generation) return;
    if (coins) { Board.shout(z.turn, "−" + coins, "#a8242f"); Board.shout(to, "+" + coins, "#1f5fae"); }
    await pause(1500); if (g === generation && controls(z) && s === z) nextTurn();
  } else if (z.phase === "ready-to-roll") {
    const e = z.move.kind === "duel" && EVENTS[z.ev], byHand = me && !autoRoll;
    Board.setFocus(z.move.who);
    $("dock").innerHTML = `<p class="big">${name} würfelt</p>`;
    modal(`${e ? `<p class="big">${e.name}</p><p>${eventText(z)}</p>` : rollNote(z) ? `<p>${rollNote(z)}</p>` : ""}<div class="roll-row">${`<div class="die ${byHand ? "" : "rolling"}">${dieSvg(6)}</div>`.repeat(diceCount(z))}${z.pets[0].who === z.move.who ? `<div class="pet-roll">${Board.petArt[0]}<b>50 % für +${CROC_BONUS}</b></div>` : ""}${z.pets[1].who === z.move.who ? `<div class="pet-roll">${Board.petArt[1]}<b>50 % für ${GUNTHER_FIND} Münzen</b></div>` : ""}</div>${byHand ? `<button type="button" class="go" id="roll-now">Würfeln</button>${session.mode === "online" ? `<p class="note">Nach ${ROLL_WAIT} Sekunden rollt er von selbst.</p>` : ""}` : `<p class="big">${name} würfelt …</p>`}`, "win");
    if (byHand) {
      const roll = () => s === z && rollDie();
      $("roll-now").onclick = roll; $("roll-now").focus({ preventScroll: true }); document.querySelectorAll(".die").forEach(w => { w.onclick = roll; w.style.cursor = "pointer"; });
      if (session.mode === "online") later(rollDie, ROLL_WAIT * 1000);   // nobody has to wait for a forgotten die
    } else if (controls(z)) later(rollDie, e || rollNote(z) ? 1500 : 700);   // the die rolls by itself, long enough to read why it counts differently
  } else if (z.phase === "roll") {
    $("dock").innerHTML = `<p class="big">${name} würfelt</p>`;
    modal(`<div class="roll-row">${z.dice.map(() => `<div class="die rolling">${dieSvg(1 + random(6))}</div>`).join("")}${z.pets[0].who === z.move.who ? `<div class="pet-roll" id="croc-roll">${Board.petArt[0]}<b>…</b></div>` : ""}${z.pets[1].who === z.move.who ? `<div class="pet-roll" id="gunther-roll">${Board.petArt[1]}<b>…</b></div>` : ""}</div><p class="big" id="roll-text">&nbsp;</p>`, "win");
    for (let i = 0; i < 9; i++) { await pause(95); if (g !== generation) return; document.querySelectorAll(".die").forEach((w, k) => { w.innerHTML = dieSvg(i === 8 ? z.dice[k] : 1 + (z.dice[k] + i * 2 + random(2)) % 6); }); beep(260 + i * 25); }
    document.querySelectorAll(".die").forEach(w => w.classList.remove("rolling")); beep(784, 1047);
    if ($("roll-text")) $("roll-text").textContent = z.info.slice(0, 160);
    if ($("gunther-roll")) { $("gunther-roll").querySelector("b").textContent = z.found ? `+${GUNTHER_FIND} Münzen` : "diesmal nichts"; $("gunther-roll").classList.toggle("hit", !!z.found); }
    if ($("croc-roll")) { $("croc-roll").querySelector("b").textContent = z.moo ? "+" + CROC_BONUS : "diesmal nichts"; $("croc-roll").classList.toggle("hit", !!z.moo); }
    await pause(1500); if (g !== generation) return;
    modal(""); await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) afterMove();
  } else if (z.phase === "move") {
    modal(""); $("dock").innerHTML = `<p class="big">${z.move.kind === "gate" ? `${name} gibt den Antrag ab!` : z.move.leap ? `Mathe auf Lücke: ${name} springt vor` : `${name} läuft weiter`}</p>`;
    await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) afterMove();
  } else if (z.phase === "field") {
    const n = Math.abs(z.delta), red = z.kind === "red";
    modal(""); Board.setFocus(z.turn); Board.shout(z.turn, (red ? "−" : "+") + n, red ? "#a8242f" : "#1f5fae"); red ? beep(330, 247) : beep(988, 1319);
    $("dock").innerHTML = `<p class="big">${red ? (n ? `Rotes Feld: ${name} verliert ${n} Münzen` : `Rotes Feld, aber ${name} hat keine Münzen`) : `${z.players[z.turn].pos === SPEED_FIELD ? "Genau am Blitzer gehalten, kein Bußgeld" : "Blaues Feld"}: ${name} bekommt ${n} Münzen`}</p>`;
    await pause(1500); if (g === generation && controls(z) && s === z) afterField();
  } else if (z.phase === "special") {
    const spot = SPECIALS[z.kind], o = spot.outcomes[z.outcome], wait = z.kind === "wheel" ? 3400 : z.kind === "pot" ? 900 : 1900;
    Board.setFocus(z.move.who); beep(...{ train: [784, 659, 523], tax: [147, 139, 131], wheel: [523, 659, 784], pot: [659, 784] }[z.kind]);
    $("dock").innerHTML = `<p class="big">${{ train: `${name} wartet auf die S-Bahn`, tax: `Das Finanzamt sieht sich ${name} genau an`, wheel: `${name} dreht am Glücksrad`, pot: `${name} schaut in die WG-Kasse` }[z.kind]}</p>`;
    const m = modal(`<div class="spot ${z.kind}">${spotArt(z)}</div><h2 id="spot-name">${spot.name}</h2><p id="spot-text">&nbsp;</p>`, "win");
    if (z.kind === "wheel") for (let i = 0, t = 0; i < 22; i++, t += 40 + i * 10) setTimeout(() => g === generation && s === z && beep(500 + i % 2 * 80), t);
    await pause(wait); if (g !== generation) return;
    m.querySelector(".spot")?.classList.add("done"); beep(...z.kind === "tax" && z.outcome < 3 || z.kind === "train" && z.outcome || o.sign === "blank" ? [330, 247, 196] : [784, 988, 1319]);
    if ($("spot-name")) { $("spot-name").textContent = z.kind === "pot" ? coinText(z.pot) : o.name; $("spot-text").textContent = z.kind === "train" && z.outcome < 2 && nextStop(z.players[z.move.who].pos, z.outcome ? -1 : 1) === undefined ? "Endstation, bitte alle aussteigen!" : o.sign === "swap" ? `Mit ${z.players[z.victim].name}` : o.text ?? ""; }
    await pause(2400); if (g !== generation) return;
    modal(""); if (controls(z) && s === z) settle();
  } else if (z.phase === "settled") {
    modal(""); Board.setFocus(z.move.who);
    $("dock").innerHTML = `<p class="big">${SPECIALS[z.kind].name}: ${name} ${esc(z.info.slice(0, 160))}</p>`;
    await moveAll(); if (g !== generation) return;
    const taxed = z.kind === "tax" && z.outcome < 3, payers = z.gains.map((n, i) => taxed && n < 0 ? i : -1).filter(i => i >= 0);
    if (payers.length) { beep(1568, 1175, 784, 392); await Promise.all(payers.map(i => Board.zap(i, z.move.who))); if (g !== generation) return; }
    if (taxed && !z.gains[z.move.who]) Board.shout(z.move.who, "Pleite!", "#a8242f", 2300);
    z.gains.forEach((n, i) => { if (n) Board.shout(i, (n > 0 ? "+" : "−") + Math.abs(n), n > 0 ? "#1f5fae" : "#a8242f", 2300); }); if (z.gains.some(n => n)) z.gains[z.move.who] > 0 ? beep(988, 1319) : beep(330, 247);
    await pause(z.gains.some(n => n) || taxed ? 2400 : 1700); if (g === generation && controls(z) && s === z) afterWalk();
  } else if (z.phase === "shop") {
    const p = z.players[z.move.who], full = p.cards.length >= MAX_CARDS, broke = !z.foods.some(b => PETS[b].food.price <= p.coins) && !full && z.goods.every(k => CARDS[k].price > p.coins);
    Board.setFocus(z.move.who);
    beep(784, 988);
    $("dock").innerHTML = `<p class="big">${name} ist im Späti</p>`;
    const m = modal(`<div class="qhead"><h2>Späti</h2><span class="money">${COIN}${p.coins}</span></div><p>${!me ? `${name} sieht sich um.` : full ? `Du hast schon ${MAX_CARDS} Karten, mehr passen nicht auf die Hand.${z.foods.length ? " Futter kannst du trotzdem kaufen." : ""}` : broke ? `Dafür reichen deine Münzen gerade nicht.${p.pos < SHOPS.at(-1)[0] ? " Komm beim nächsten Laden wieder." : ""}` : "Kauf eine Karte. Einsetzen kannst du sie, wenn du wieder dran bist."}${PETS.map((b, i) => z.pets[i].who < 0 && z.pets[i].shop === p.pos && foodOwner(z, i) >= 0 ? ` ${b.food.name}: ausverkauft.` : "").join("")}</p>
      <div class="goods">${z.foods.map(b => [b, PETS[b].food]).map(([b, f]) => cardHtml(f, `<button type="button" data-w="f${b}" ${!me || p.coins < f.price ? "disabled" : ""}>${COIN}${f.price}</button>`)).join("")}${z.goods.map(k => cardHtml(CARDS[k], `<button type="button" data-w="${k}" ${!me || full || p.coins < CARDS[k].price ? "disabled" : ""}>${COIN}${CARDS[k].price}</button>`)).join("")}</div>
      <button type="button" class="secondary" id="pass" ${me ? "" : "disabled"}>${me ? (z.move.rest ? "Weiterlaufen, ohne zu kaufen" : "Schließen, ohne zu kaufen") : `${name} überlegt …`}</button>`, "shop");
    m.querySelectorAll("[data-w]").forEach(b => b.onclick = () => me && s === z && buy(b.dataset.w[0] === "f" ? b.dataset.w : +b.dataset.w));
    $("pass").onclick = () => me && s === z && buy(null);
    if (bot) later(() => { const f = z.foods.find(b => p.coins >= PETS[b].food.price); if (f !== undefined) return buy("f" + f); const k = full ? [] : z.goods.filter(k => CARDS[k].price <= p.coins).sort((a, b) => CARDS[b].price - CARDS[a].price); buy(k[0] ?? null); }, 2600);
    if (standIn) later(() => buy(null), 1500);
  } else if (z.phase === "pet") {
    const p = z.players[z.move.who], b = PETS[z.pet], has = p.food[z.pet]; Board.setFocus(z.move.who); beep(...b.tones);
    $("dock").innerHTML = `<p class="big">${name} trifft ${b.whom}</p>`;
    modal(`<div class="big-pet">${Board.petArt[z.pet]}</div><h2>${b.line}</h2><p>${has ? `Fütterst du ${b.whom}, folgt er dir und ${b.ability}.` : foodOwner(z, z.pet) >= 0 ? `${esc(z.players[foodOwner(z, z.pet)].name)} hat das einzige Futter schon gekauft: ${b.food.one} ${b.food.name}.` : `Dafür brauchst du ${b.food.one} ${b.food.name}. Futter gab es im ${1 + SHOPS.findIndex(l => l[0] === z.pets[z.pet].shop)}. Laden für ${b.food.price} Münzen. Auf der Karte hängt dort ein Schild.`}</p>
      <div class="acts">${has ? `<button type="button" class="go" id="feed" ${me ? "" : "disabled"}>${b.food.name} füttern</button>` : ""}<button type="button" class="secondary" id="pass" ${me ? "" : "disabled"}>${me ? (z.move.rest ? "Weiterlaufen" : "Schließen") : `${name} überlegt …`}</button></div>`, "win");
    if ($("feed")) $("feed").onclick = () => me && s === z && feed(true);
    $("pass").onclick = () => me && s === z && feed(false);
    if (bot || standIn) later(() => feed(has), 2200);
  } else if (z.phase === "fed") {
    modal(""); Board.setFocus(z.move.who); Board.shout(z.move.who, PETS[z.pet].shout, "#6f4326"); beep(...PETS[z.pet].tones);
    $("dock").innerHTML = `<p class="big">${PETS[z.pet].who} folgt jetzt ${name}</p>`;
    await pause(1900); if (g === generation && controls(z) && s === z) afterShop(structuredClone(z.players));
  } else if (z.phase === "card") {
    beep(523, 698, 880);
    $("dock").innerHTML = `<p class="big">${z.between ? `Jede ${ESTIMATE_EVERY}. Frage ist eine Schätzfrage für alle` : z.ev === COIN_DUEL ? z.duelists.map(i => `${esc(z.players[i].name)} setzt ${z.stakes[i]}`).join(", ") : z.ev === REGISTRATION ? `${name} öffnet das Uni-Portal, alle machen mit` : `Grünes Feld: ${name} zieht eine Ereigniskarte`}</p>`;
    modal(cardHtml({ ...EVENTS[z.ev], text: eventText(z) }), "win draw");
    await pause(3800); if (g === generation && controls(z) && s === z) commit({ phase: "duel", ...(z.ev === REGISTRATION ? drawCourses() : z.estimate === null ? drawQuestion(random(CATEGORIES.length)) : {}) });
  } else if (z.phase === "duel") {
    $("dock").innerHTML = `<p class="big">${z.ev === REGISTRATION ? "Wer zuerst im richtigen Kurs ist, gewinnt" : z.estimate === null ? "Wer zuerst richtig antwortet, gewinnt" : z.duelists.length > 2 ? "Wer am nächsten dran ist, gewinnt" : "Wer näher dran ist, gewinnt"}</p>`;
    z.estimate === null ? showDuel(z) : showEstimate(z);
  } else if (z.phase === "duel-end") {
    modal(z.ev === REGISTRATION ? registrationHtml(z) : z.estimate === null ? questionHtml(z) : estimateHtml(z), z.ev === REGISTRATION ? "win" : ""); z.winner >= 0 ? beep(523, 659, 784) : beep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.winner < 0 ? z.ev === COIN_DUEL ? `${z.duelists.length > 2 ? "Alle" : "Beide"} behalten ihren Einsatz` : z.ev === REGISTRATION ? "Niemand hat den Platz bekommen" : "Niemand gewinnt diese Runde" : z.ev === REGISTRATION ? `${esc(z.players[z.winner].name)} schnappt sich den letzten Platz` : `${esc(z.players[z.winner].name)} gewinnt das Duell`}</p>`;
    await pause(z.estimate === null ? 3000 : 5000); if (g !== generation) return;
    modal(""); await moveAll(); await pause(300); if (g !== generation) return;
    if (controls(z) && s === z) duelRolls(z, z.winner) ? commit({ phase: "ready-to-roll", move: { who: z.winner, kind: "duel", rest: 0, stopped: false } }) : nextTurn();
  } else if (z.phase === "play-card") {
    beep(659, 880, 1047);
    $("dock").innerHTML = `<p class="big">${name} setzt eine Karte ${z.players[z.victim] && isCrowd(z) ? `gegen ${esc(z.players[z.victim].name)} ` : ""}ein</p>`;
    modal(cardHtml(CARDS[z.card]), "win draw");
    await pause(CARDS[z.card].art ? 2600 : 1900); if (g !== generation) return;
    modal("");
    if (z.blocked && z.players[z.victim]) { $("dock").innerHTML = `<p class="big">Die Karte prallt am Matcha Latte von ${esc(z.players[z.victim].name)} ab</p>`; Board.shout(z.victim, "Matcha!", "#5f7d33"); beep(880, 660, 880); await pause(1500); if (g !== generation) return; }
    await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) z.move ? afterMove() : commit({ phase: "choose" });
  } else {
    const w = z.winner, quitters = z.players.filter(p => p.out), standings = z.players.map((_, i) => i).sort((a, b) => (b === w) - (a === w) || z.players[a].out - z.players[b].out || z.players[b].pos - z.players[a].pos).map(i => z.players[i]);
    beep(523, 659, 784, 1047);
    $("dock").innerHTML = `<p class="big">Partie beendet</p>`;
    const m = modal(`<div style="--c:${COLORS[w]}">${Board.portrait(z.players[w].fig, w)}</div><h2>${esc(z.players[w].name)} gewinnt!</h2>${z.out ? "" : `<p class="stamp">Antrag eingegangen</p><p>Der BAföG-Antrag ist abgegeben. Bearbeitungszeit: nur 8 bis 12 Monate.</p>`}
      ${z.out ? `<p>${z.players.length === 2 ? `${esc(z.players[1 - w].name)} hat das Spiel verlassen.` : quitters.length >= z.players.length - 1 ? "Alle anderen haben das Spiel verlassen." : `${esc(z.players[0].name)} hat die Partie für alle beendet. ${esc(z.players[w].name)} lag vorne.`}</p>` : `<p>${standings.map(p => `${esc(p.name)}: ${p.out ? "ausgestiegen, " : ""}${p.ok} von ${p.total} richtig, ${p.coins} Münzen, Feld ${p.pos}`).join("<br>")}</p>`}
      <div class="acts">${z.out || activePlayers(z.players).length < 2 || (session.mode === "online" && !Net.connected()) ? "" : `<button type="button" class="go" id="rematch">Revanche</button>`}<button type="button" class="secondary" id="to-menu">Zum Menü</button></div>`, "win");
    m.insertAdjacentHTML("afterbegin", Array.from({ length: 36 }, (_, i) => `<i class="conf" style="left:${i * 2.8}%;background:${["#e3b75a", "#f6dc93", "#b98427"][i % 3]};animation-delay:-${(i * .73) % 3.4}s"></i>`).join(""));
    // In a rematch the last player starts
    if ($("rematch")) $("rematch").onclick = () => { if (s !== z) return; const last = others(z.players, w).sort((a, b) => z.players[a].pos - z.players[b].pos)[0], next = newGame(z.players, last, z.seq, z.big); if (session.mode === "online") publish(next); receive(next); };
    $("to-menu").onclick = toMenu;
  }
};

// Online: whoever loses the connection is represented after the grace period. If somebody is there but does nothing for long, others may end that turn.
setInterval(() => {
  if (s && session?.mode === "online" && s.phase !== "end" && !running && controls(s) && shownId !== s.n) return receive(s);
  if (s && session?.mode === "online" && !Net.connected()) return;   // without the host the game rests
  if (!s || session?.mode !== "online" || s.phase === "end" || controls(s) || Date.now() - lastChange < 45000 || $("skip")) return;
  modal(`<h2>${esc(s.players[actor(s)].name)} reagiert nicht</h2><p>Du kannst weiter warten oder den Zug überspringen.</p><button type="button" class="go" id="skip">Zug überspringen</button>`);
  $("skip").onclick = () => { if (!controls(s)) { modal(""); nextTurn(); } };
}, 2000);

// ---------- Start, menu ----------
const begin = (slot, z) => {
  $("form").close();
  generation++; running = false; pending = null; session = slot;
  Board.setPets([]); Board.setFigures(z.players.map(p => p.fig)); Board.setActive(true);
  $("btn-map").hidden = !Board.isPortrait(); $("btn-map").textContent = "Ganze Karte";
  receive(z);
};
const toMenu = () => {
  $("form").close();
  const inGame = session?.mode === "online" && !session.waiting && s && s.phase !== "end";
  // The game lives at the host. If the host leaves it is over for everybody. If a guest leaves the others play on.
  if (inGame && session.me === 0) {
    const z = structuredClone(s), winner = others(z.players, session.me).sort((a, b) => z.players[b].pos - z.players[a].pos)[0] ?? session.me;
    z.players[session.me].out = true; publish({ ...z, seq: s.seq + 1, n: Math.random(), phase: "end", winner, out: true });
  }
  if (Net) { if (session?.mode === "online") Net.leave(); else Net.abandon(); setAddress(null); }
  hasLeft = []; awaySince = []; answers = [];
  generation++; running = false; pending = null; clearTimeout(turnTimer); stopDuel(); s = null; session = null; writeStore(sessionStorage, "qp-game", null);
  Board.setActive(false); Board.watch(-1); Board.setPets([]); Board.setPositions([0, 0]);
  $("hud").hidden = $("dock").hidden = $("btn-menu").hidden = $("btn-map").hidden = $("pot").hidden = true; Board.setPot(null);
  showMenu();
};
// ---------- Menu during the game: a sheet that looks like a BAföG application ----------
const isHost = () => session?.mode !== "online" || session.me === 0;
const canRestart = () => !!s && !!session && !session.waiting && isHost() && !s.out && activePlayers(s.players).length > 1;
// Everybody keeps the seat. The number jumps ahead so that a move somebody makes at the same moment does not win against the restart.
const restart = () => {
  if (!canRestart()) return;
  const next = newGame(s.players, session.mode === "bot" ? 0 : shuffle(activePlayers(s.players))[0], s.seq + 5, s.big);
  if (session.mode === "online") publish(next);
  begin(session, next); toast("Neue Partie, alle starten wieder unten");
};
const openForm = () => {
  const f = $("form"), online = session?.mode === "online", playing = !!s && !!session && !session.waiting;
  const choice = (name, on, yes, no) => [[1, yes], [0, no]].map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${!!v === on ? "checked" : ""}><span>${t}</span></label>`).join("");
  const step = (id, text, question, yes) => `<div id="${id}"><button type="button" class="ask">${text}</button><div class="sure" hidden><p>${question}</p><button type="button" class="yes">${yes}</button><button type="button" class="no">Doch nicht</button></div></div>`;
  const leaving = !online ? ["Partie beenden", "Der Spielstand geht verloren.", "Ja, beenden"] : session.me === 0 ? ["Partie für alle beenden", "Die Partie läuft über dein Gerät und endet damit für alle.", "Ja, für alle beenden"] : ["Partie verlassen", "Du kannst danach nicht zurückkommen.", "Ja, verlassen"];
  const parts = [
    `<fieldset><legend>Ton</legend>${choice("sound", soundOn, "an", "aus")}</fieldset>`,
    `<fieldset><legend>Würfeln</legend>${choice("roll", autoRoll, "automatisch", "per Hand")}${online ? `<p>Gilt nur für dich.</p>` : ""}</fieldset>`,
    playing && canRestart() && `<fieldset><legend>Neustart${online ? " (nur vom Gastgeber auszufüllen)" : ""}</legend>${step("form-restart", "Partie neu starten", "Alle fangen wieder von vorne an.", "Ja, neu starten")}</fieldset>`,
    playing && `<fieldset><legend>Abbruch</legend>${step("form-leave", ...leaving)}</fieldset>`,
  ].filter(Boolean);
  f.innerHTML = `<div class="form-head"><div><p><b>BAföG</b> Formblatt 0, Seite 1 von 1</p><h2>Antrag auf Spielmenü</h2></div>${formIcon()}</div><div class="form-parts">${parts.join("")}</div>
    <div class="form-foot"><p>Bitte nur Kreuze machen. Bearbeitungszeit: ausnahmsweise sofort.</p><button type="button" class="go" id="form-close">${playing ? "Weiterspielen" : "Fertig"}</button></div>`;
  f.querySelectorAll("[name=sound]").forEach(b => b.onchange = () => { soundOn = b.value === "1"; writeStore(localStorage, "qp-sound", soundOn); beep(660); });
  f.querySelectorAll("[name=roll]").forEach(b => b.onchange = () => { autoRoll = b.value === "1"; writeStore(localStorage, "qp-roll", autoRoll); beep(600); if (autoRoll && $("roll-now")) rollDie(); });
  const wire = (id, act) => { const e = $(id); if (!e) return; const [ask, sure] = e.children, swap = open => { ask.hidden = open; sure.hidden = !open; (open ? sure.querySelector(".no") : ask).focus(); }; ask.onclick = () => swap(true); sure.querySelector(".no").onclick = () => swap(false); sure.querySelector(".yes").onclick = () => { f.close(); act(); }; };
  wire("form-restart", restart); wire("form-leave", toMenu);
  $("form-close").onclick = () => f.close();
  if (!f.open) f.showModal();
};
$("form").onpointerdown = e => { const b = $("form").getBoundingClientRect(); if (e.target === $("form") && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) $("form").close(); };   // a click beside the sheet
$("btn-menu").innerHTML = `${formIcon()}<span>Menü</span>`; $("btn-menu").onclick = openForm;
const formButton = () => `<button type="button" class="form-button" id="open-form" aria-label="Menü" title="Menü">${formIcon()}</button>`;
$("btn-map").onclick = () => $("btn-map").textContent = Board.toggleMap() ? "Näher ran" : "Ganze Karte";
addEventListener("resize", () => { $("btn-map").hidden = !s || !Board.isPortrait(); });

const MODES = [["local", "Zu zweit am Gerät"], ["bot", "Gegen Computer"], ["online", "Freunde einladen"]];
const playerFrom = i => ({ name: (menu.names[i] || "").trim().slice(0, 16) || `Spieler ${i + 1}`, fig: menu.figs[i] });
const rulesHtml = () => `<details id="rules"><summary>Spielregeln und Felder</summary><ul>
      <li>Wähle eine Kategorie. Bei einer richtigen Antwort wird gewürfelt und du läufst so viele Felder vor. Bei einer falschen bleibst du stehen. Ob der Würfel von selbst rollt oder du ihn antippst, stellst du im Menü ein.</li>
      <li><i style="background:#3f79c4">+${BLUE_COINS}</i>Blau: Du bekommst ${BLUE_COINS} Münzen, immer bevor dort etwas anderes passiert.</li>
      <li><i style="background:#d14b4b">−${RED_COINS}</i>Rot: Du verlierst ${RED_COINS} Münzen.</li>
      <li><i style="background:#f4c64e;color:#2b2230">−${SPEED_FINE}</i>Blitzer: Er steht an dem gelb umrandeten Feld ${fieldsLeft(SPEED_FIELD)} Felder vor dem Ziel. Läufst du daran vorbei, zahlst du ${SPEED_FINE} Münzen Bußgeld, egal ob mit Würfel oder Karte. Landest du genau darauf, zahlst du nichts. Wer weniger hat, zahlt alles. Zurückgeworfen werden und Plätze tauschen kostet nichts.</li>
      <li><i style="background:#3f9a5c">!</i>Grün: Ereigniskarte. Alle bekommen dieselbe Frage, die schnellste richtige Antwort gewinnt.</li>
      <li>${spotIcon("train")}S-Bahn: Meistens geht es zur nächsten Haltestelle vor, manchmal zurück. Bei „+60 MIN“ setzt du deinen nächsten Zug aus. An der Endstation gibt es ${SEAT_COINS} Münzen.</li>
      <li>${spotIcon("wheel")}Glücksrad: Münzen, eine Karte, Platztausch oder eine Niete.</li>
      <li>${spotIcon("tax")}Finanzamt: Nachzahlung (${TAX_BILL} Münzen), Steuerprüfung (die Hälfte deiner Münzen) oder Soli (alle zahlen ${TAX_ALL}). Ganz selten gibt es ${TAX_REFUND} Münzen zurück.</li>
      <li>${spotIcon("pot")}WG-Kasse: Was ihr auf roten Feldern, am Blitzer und ans Finanzamt verliert, sammelt sich hier. Wer genau auf dem Feld landet, bekommt alles. Der Stand steht auf dem Feld und unten am Rand. Danach liegen wieder ${POT_START} Münzen drin.</li>
      <li><i style="background:#2e7f96">✓</i>Kursanmeldung: Das Minispiel für alle. Ihr seht dieselbe Kursliste, und in einem Kurs ist noch ein Platz frei. Wer Nummer und Name zuerst richtig antippt, bekommt ${COURSE_COINS} Münzen. Ein falscher Kurs sperrt dich ${COURSE_LOCK} Sekunden. Nach ${COURSE_TIME} Sekunden ist die Anmeldung zu.</li>
      <li><i style="background:#7d3f98">S</i>Spätis am Wegrand: Läufst du vorbei, kannst du mit deinen Münzen eine Karte kaufen und sie später einsetzen.</li>
      <li>Schätzfragen: Jede ${ESTIMATE_EVERY}. Frage schätzen alle eine Zahl. Wer am nächsten dran ist, gewinnt. Bei Gleichstand zählt die schnellere Antwort.</li>
      <li>Würfelkarten aus dem Laden, für den Wurf nach deiner nächsten richtigen Antwort: ${CARDS.filter(k => k.dice).map(k => `${k.name} (${k.short})`).join(", ")}.</li>
      <li>Uni-Karten: „Abgelehnter Antrag“ wirft einen Gegner ${REJECT_FIELDS} Felder zurück, dafür bekommt er ${REJECT_COINS} Münzen. „Mathe auf Lücke“ lässt dich ${LEAPS_LATER + 1}-mal ${LEAP_FIELDS} Felder vorspringen, verteilt auf ${LEAPS_LATER + 1} Züge. Die „Uni-Website“ lässt einen Gegner vielleicht aussetzen, aber nie zweimal hintereinander. „Matcha Latte“ wehrt die nächste Karte gegen dich ab.</li>
      <li>Heiliger Karneval Vodka: steht selten im Laden und bringt dich bei einer richtigen Antwort ${VODKA_STEPS} Felder vor.</li>
      <li>Begleiter: Das Krokodil Krokuz und die Bartagame Gunther stehen in jeder Partie auf anderen Feldern. Fischbrötchen und Steppengrille gibt es in einem Laden davor, dort hängt ein Schild mit dem Futter. Jedes Futter gibt es nur einmal pro Partie. Wer einen Begleiter füttert, dem folgt er. ${PETS.map(b => `${b.who} ${b.ability}.`).join(" ")}</li>
      <li>Münzduell: Landest du nach deinem Wurf auf dem Feld eines Gegners, setzt jeder dort ${STAKE} Münzen. Wer weniger hat, setzt alles. Die schnellste richtige Antwort bekommt die Einsätze der anderen. Wer keine Münzen hat, macht nicht mit.</li>
      <li>Ab drei Leuten: Karten wie „Rundfunkbeitrag“ und „Abgelehnter Antrag“ setzt du gegen einen Mitspieler deiner Wahl ein. Der Passat und Gunther treffen jeden, den du überholst.</li>
      <li>Große Runde: Diesen Schalter gibt es beim Einladen, dann passen bis zu ${SEATS_BIG} Leute in die Lobby. Ab ${BIG_FROM} Leuten gelten dort zwei Zusatzregeln. Rückenwind: Nach jeder richtigen Antwort läufst du ${TAILWIND} Felder mehr, als der Wurf ergibt. Mitraten: Ist jemand anderes dran, tippst du mit, und der schnellste richtige Tipp bekommt ${coinText(TIP_COINS)}. An der Barriere rät niemand mit.</li>
      <li>Ziel: Ganz oben auf dem Berg steht das BAföG-Amt. Wer zuerst ankommt, gibt seinen Antrag ab und gewinnt.</li>
      <li>Barriere: Kurz vor dem Amt bleibt jeder stehen. Ab dem nächsten Zug bekommst du dort eine schwere Frage. Richtig heißt Sieg, falsch heißt zurückrutschen und neu anlaufen.</li>
      <li>Rutschpartie: Auf der roten Steilstrecke zum Amt, gleich nach dem letzten Laden, kostet eine falsche Antwort ${SLIDE_FIELDS} Felder und bis zu ${SLIDE_COINS} Münzen, die der Letzte bekommt. Bist du selbst Letzter, rutschst du nur ${SLIDE_FIELDS_LAST} Feld zurück und behältst deine Münzen. Weiter als bis zum letzten Laden rutscht niemand.</li>
      <li>S-Bahn, Finanzamt, Glücksrad, WG-Kasse und Läden wirken immer, wenn du dort landest, auch nach einer Karte oder einem Duell. Alle anderen Felder wirken nur nach einer Kategorie-Frage. Wer zurückrutscht, mit der S-Bahn ankommt oder den Platz tauscht, löst das neue Feld nicht aus.</li></ul></details>`;
// Can picker below the name. taken() = figures that are locked because somebody else has them
const figurePicker = (i, taken, next) => {
  $("fig" + i).innerHTML = Board.portrait(menu.figs[i]);
  $("cans" + i).innerHTML = `<p><b>${Board.FIGURES[menu.figs[i]].name}</b> „${Board.FIGURES[menu.figs[i]].line}“</p>` + Board.FIGURES.map((f, n) => `<button type="button" data-n="${n}" aria-pressed="${n === menu.figs[i]}" aria-label="${f.name}" title="${f.name}" ${taken().includes(n) ? "disabled" : ""}>${Board.portrait(n)}</button>`).join("");
  $("cans" + i).querySelectorAll("button").forEach(b => b.onclick = () => { menu.figs[i] = +b.dataset.n; beep(600); next(); figurePicker(i, taken, next); });
};
const showMenu = () => {
  if (menu.figs[0] === menu.figs[1]) menu.figs[1] = (menu.figs[0] + 1) % Board.FIGURES.length;
  const row = i => `<div class="row" style="--c:${COLORS[i]}"><div class="fig" id="fig${i}"></div><label for="name${i}">${menu.mode === "local" ? `Spieler ${i + 1}` : "Dein Name"}<input id="name${i}" maxlength="16" autocomplete="off" value="${esc(menu.names[i])}"></label></div><div class="cans" id="cans${i}" style="--c:${COLORS[i]}"></div>`;
  modal(`${formButton()}<h1>Quizparty</h1><p class="edition">Brainrot Edition</p><p>Raus aus dem Hotel Mama, rauf zum BAföG-Amt: Wer als Erster den Antrag abgibt, gewinnt.</p>
    <div class="modes">${MODES.map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${m === menu.mode}">${t}</button>`).join("")}</div>
    ${row(0)}${menu.mode === "local" ? row(1) : ""}
    ${rulesHtml()}
    ${menu.mode === "online" ? `<div id="online"></div>` : `<button type="button" class="go" id="start-game">Los geht’s</button>`}`, "menu");
  const save = () => writeStore(localStorage, "qp-menu", menu);
  $("modal").querySelectorAll("[data-m]").forEach(b => b.onclick = () => { menu.mode = b.dataset.m; save(); showMenu(); });
  [0, 1].forEach(i => {
    if (!$("name" + i)) return;
    $("name" + i).oninput = e => { menu.names[i] = e.target.value; save(); };
    figurePicker(i, () => menu.mode === "local" ? [menu.figs[1 - i]] : [], () => { save(); Board.setFigures(menu.figs); if (menu.mode === "local") $("cans" + (1 - i)).querySelectorAll("button").forEach(b => b.disabled = +b.dataset.n === menu.figs[i]); });
  });
  Board.setFigures(menu.figs); $("open-form").onclick = openForm;
  if ($("start-game")) $("start-game").onclick = async () => {
    $("start-game").disabled = true; await questionsReady;
    const a = playerFrom(0), b = menu.mode === "bot" ? { name: "Robo", fig: (a.fig + 1 + random(Board.FIGURES.length - 1)) % Board.FIGURES.length } : playerFrom(1);
    begin({ mode: menu.mode, me: 0 }, newGame([a, b], menu.mode === "bot" ? 0 : random(2)));
  };
  if (menu.mode === "online") showOnline();
};

// ---------- Lobby with invitation link ----------
const setAddress = code => { try { history.replaceState(null, "", location.pathname + (code ? "?lobby=" + code : "")); } catch {} };
const distinctFigs = figs => figs.reduce((a, f) => { while (a.includes(f)) f = (f + 1) % Board.FIGURES.length; return [...a, f]; }, []);
const adoptSeats = l => { hasLeft = l.map(p => !!p?.gone); awaySince = l.map((p, i) => !p || p.online || p.gone ? 0 : awaySince[i] || Date.now()); };
const taken = m => showNotice(m.running ? "Diese Partie läuft schon" : "Diese Lobby ist schon voll", m.running ? "Ihr könnt nach dieser Partie zusammen eine neue Lobby eröffnen." : `Es sind schon ${m.seats?.length ?? "alle"} Leute dabei. Eröffne einfach eine eigene Lobby.`);
const lobbyHandlers = code => ({
  door: m => m.full ? taken(m) : showInvitation(code, m.seats.filter(Boolean)),   // no seat yet: show the invitation
  full: taken,
  room: m => {
    adoptSeats(m.seats);
    if (session?.id !== code) session = { mode: "online", waiting: true, me: m.me, id: code };
    session.me = m.me; answers = m.answers ?? [];
    const z = m.s && validate(m.s);
    if (session.waiting) return z ? begin({ mode: "online", me: m.me, id: code }, z) : showWaitingRoom(code, m.seats);
    // after a lost connection the newer state counts
    if (z && (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n))) receive(z); else if (!z || s.seq > z.seq) Net.state(s);
    if (s) hud(s); if (duel?.active && duel.a[m.me]) Net.answer({ n: duel.z.n, ...duel.a[m.me] });
    checkRivals();
  },
  seats: m => {
    const wasAway = awaySince, hadLeft = hasLeft; adoptSeats(m.seats);
    if (session?.waiting) return showLobbySeats(m.seats);
    if (!s || !session) return;
    s.players.forEach((p, i) => {
      if (i === session.me || p.out) return;
      if (hasLeft[i] && !hadLeft[i]) toast(`${p.name} hat das Spiel verlassen`);
      else if (!awaySince[i] !== !wasAway[i] && s.phase !== "end") toast(awaySince[i] ? `${p.name} hat gerade keine Verbindung` : `${p.name} ist wieder da`);
    });
    if (s.phase === "end") { if (activePlayers(s.players).length < 2) $("rematch")?.remove(); return; }
    if (session.me === 0 && activePlayers(s.players).length < 2) return commit({ phase: "end", winner: activePlayers(s.players)[0] ?? 0, out: true });
    hud(s); Board.setHidden(hasLeft);
    if (duel && controls(duel.z) && (duel.active || duel.estimate) && allDone()) duel.estimate ? evaluateEstimates() : evaluate();
  },
  state: m => {
    const z = validate(m.s); if (!z || !session) return;
    if (session.waiting) return begin({ mode: "online", me: session.me, id: code }, z);
    if (z.seq <= s.seq && (z.seq < s.seq || z.n === s.n)) return;
    // The host has started over in the middle of a game: drop whatever is still being shown
    if (s.phase !== "end" && s.players.some(p => p.total) && z.players.every(p => !p.total && !p.pos)) { begin(session, z); return toast("Der Gastgeber hat die Partie neu gestartet"); }
    receive(z);
  },
  answer: m => { answers[m.i] = m.d; checkRivals(); },
  connected: (yes, n) => {
    if (yes) return;
    if (session && !session.waiting) {
      if (session.me > 0 && s) { awaySince[0] ||= Date.now(); if (s.phase !== "end") { hud(s); if (n === 1) toast("Verbindung verloren, wird neu aufgebaut …"); } }
      return;
    }
    const w = document.querySelector(".waiting"); if (!w) return;
    w.textContent = session ? "Verbindung wird aufgebaut" : "Warte auf den Gastgeber";
    if (n >= 3 && !$("trouble")) w.insertAdjacentHTML("afterend", `<p class="note" id="trouble">${session?.me === 0 ? "Das dauert länger als sonst. Prüfe deine Internetverbindung." : "Wer die Lobby eröffnet hat, muss das Spiel geöffnet haben. Klappt es trotzdem nicht, ladet beide die Seite neu und schaltet VPN und Werbeblocker kurz aus."}</p>`);
  },
  ready: () => { if (session?.waiting && session.me === 0) { $("trouble")?.remove(); document.querySelector(".waiting")?.replaceChildren("Warte auf deine Freunde"); showLobbySeats(lobbySeats); } },
  end: reason => {
    if (reason === "gone" && s) { $("rematch")?.remove(); if (s.phase === "end") return; }   // the host has left, the result stays on screen
    const w = reason === "replaced"; session = null; s = null; toMenu(); showNotice(w ? "In einem anderen Fenster geöffnet" : "Diese Lobby gibt es nicht mehr", w ? "Dein Spiel läuft jetzt in einem anderen Tab oder Fenster weiter." : "Eröffne einfach eine neue.");
  },
});
const showNotice = (title, text) => { modal(`<h2>${esc(title)}</h2><p>${esc(text)}</p><button type="button" class="go" id="okay">Zum Menü</button>`, "win"); $("okay").onclick = toMenu; };
// Who is in the waiting room. The host starts as soon as at least two are there.
let lobbySeats = [];
const showLobbySeats = seats => {
  const earlier = lobbySeats.filter(Boolean).length; lobbySeats = seats; if (!$("lobby-seats")) return;
  const figs = distinctFigs(seats.filter(Boolean).map(p => p.fig)); let n = 0;
  $("lobby-seats").classList.toggle("six", seats.length > SEATS_NORMAL);
  $("lobby-seats").innerHTML = seats.map((p, i) => p ? `<div class="${p.online ? "" : "away"}" style="--c:${COLORS[i]}">${Board.portrait(figs[n++], i)}<b>${esc(p.name)}</b>${i === session.me ? "<span>du</span>" : p.online ? "" : "<span>offline</span>"}</div>` : `<div class="free"><b>frei</b></div>`).join("");
  const online = seats.filter(p => p?.online).length;
  if (seats.filter(Boolean).length > earlier && earlier) beep(660, 880);
  if (session.me === 0) {
    $("start-lobby").hidden = online < 2; $("start-lobby").textContent = `Zu ${["zweit", "dritt", "viert", "fünft", "sechst"][online - 2]} starten`; $("share-link")?.classList.replace(online < 2 ? "secondary" : "go", online < 2 ? "go" : "secondary");
    if (!$("trouble")) document.querySelector(".waiting").textContent = online < 2 ? "Warte auf deine Freunde" : online < seats.length ? "Es können noch mehr mitspielen" : "Alle Plätze sind besetzt";
  } else { $("trouble")?.remove(); document.querySelector(".waiting").textContent = seats[0]?.online ? `Gleich geht es los. ${seats[0].name} startet die Partie` : "Verbindung wird aufgebaut"; }
};
const showWaitingRoom = (code, seats) => {
  const link = Net.link(code), host = session.me === 0; lobbySeats = [];
  modal(`<h2>${host ? "Lade deine Freunde ein" : "Du bist dabei"}</h2>${host ? `<p>Schick ihnen diesen Link. ${seats.length > SEATS_NORMAL ? `Große Runde: Bis zu ${SEATS_BIG} Leute passen rein. Ab ${BIG_FROM} gelten Rückenwind und Mitraten.` : "Ihr könnt zu zweit, zu dritt oder zu viert spielen."} Ohne Anmeldung.</p>
    <div class="link"><input id="link-field" readonly value="${esc(link)}" aria-label="Einladungslink"><button type="button" class="secondary" id="copy-link">Kopieren</button></div>
    ${navigator.share ? `<button type="button" class="go" id="share-link">Link teilen</button>` : ""}` : ""}
    <div class="lobby-seats" id="lobby-seats"></div>
    <p class="waiting" role="status">Lobby wird geöffnet</p>${host ? `<button type="button" class="go" id="start-lobby" hidden></button><p class="note">Lass das Spiel geöffnet, bis ihr fertig seid, denn die Partie läuft über dein Gerät. Wenn du kurz in eine andere App wechselst, komm danach hierher zurück.</p>` : ""}<button type="button" class="secondary" id="cancel">Abbrechen</button>`, "win");
  $("cancel").onclick = toMenu;
  if (host) {
    $("link-field").onclick = e => e.target.select();
    $("copy-link").onclick = async () => { try { await navigator.clipboard.writeText(link); } catch { $("link-field").select(); document.execCommand("copy"); } $("copy-link").textContent = "Kopiert"; };
    if ($("share-link")) $("share-link").onclick = () => navigator.share({ title: "Quizparty", text: "Spiel mit mir Quizparty!", url: link }).catch(() => {});
    $("start-lobby").onclick = () => { const big = lobbySeats.length > SEATS_NORMAL; Net.begin(seats => {
      const figs = distinctFigs(seats.map(p => p.fig)), names = seats.map((p, i) => { const n = seats.slice(0, i).filter(v => v.name === p.name).length; return n ? `${p.name.slice(0, 14)} ${n + 1}` : p.name; });
      return newGame(seats.map((_, i) => ({ name: names[i], fig: figs[i] })), random(seats.length), 0, big && seats.length >= BIG_FROM);
    }) || toast("Gerade ist sonst niemand verbunden."); };
  }
  // The host keeps seeing "Lobby wird geöffnet" until the link can really be reached
  if (host && seats.filter(Boolean).length < 2) { const w = document.querySelector(".waiting").textContent; showLobbySeats(seats); document.querySelector(".waiting").textContent = w; } else showLobbySeats(seats);
};
const showInvitation = (code, present) => {
  session = null;
  const usedFigs = present.map(p => p.fig), free = Board.FIGURES.map((_, n) => n).filter(n => !usedFigs.includes(n));
  if (usedFigs.includes(menu.figs[0])) menu.figs[0] = free[0];
  modal(`${formButton()}<h1>Quizparty</h1><p class="edition">Brainrot Edition</p><p>${present.length ? `${esc(present[0].name)} fordert dich heraus!` : "Du bist eingeladen!"}${present.length > 1 ? ` Schon dabei: ${present.slice(1).map(p => esc(p.name)).join(", ")}.` : ""} Kein Konto nötig.</p>
    <div class="row" style="--c:${COLORS[1]}"><div class="fig" id="fig0"></div><label for="name0">Dein Name<input id="name0" maxlength="16" autocomplete="off" value="${esc(menu.names[0] === "Spieler 1" ? "" : menu.names[0])}" placeholder="Wie heißt du?"></label></div><div class="cans" id="cans0" style="--c:${COLORS[1]}"></div>
    ${rulesHtml()}<button type="button" class="go" id="join">Mitspielen</button>`, "menu");
  const save = () => writeStore(localStorage, "qp-menu", menu);
  $("name0").oninput = e => { menu.names[0] = e.target.value; save(); };
  $("name0").onkeydown = e => { if (e.key === "Enter") $("join").click(); };
  figurePicker(0, () => usedFigs, save); $("open-form").onclick = openForm;
  $("join").onclick = () => { $("join").disabled = true; Net.takeSeat({ name: (menu.names[0] || "").trim() === "Spieler 1" ? "Gast" : (menu.names[0] || "").trim() || "Gast", fig: menu.figs[0] }); };
};
const showOnline = () => {
  const o = $("online");
  if (!Net) return void (o.innerHTML = `<p class="note">Dein Browser unterstützt keine direkten Verbindungen. Öffne die Seite in einem anderen Browser, um mit Freunden zu spielen.</p>`);
  o.innerHTML = `<div class="menu" style="display:grid;gap:12px"><div class="modes sizes" role="group" aria-label="Größe der Runde">${[[false, "Normale Runde", `2 bis ${SEATS_NORMAL} Leute`], [true, "Große Runde", `${BIG_FROM} bis ${SEATS_BIG} Leute`]].map(([big, t, n]) => `<button type="button" data-big="${big}" aria-pressed="${!!menu.big === big}">${t}<small>${n}</small></button>`).join("")}</div>
    <button type="button" class="go" id="create-lobby">Einladungslink erstellen</button><p class="note">${menu.big ? "Mit Rückenwind beim Würfeln, und wer nicht dran ist, rät mit. So wird es auch mit vielen nicht zäh." : "Ihr könnt zu zweit, zu dritt oder zu viert spielen."} Deine Freunde brauchen kein Konto, sie öffnen nur den Link, auch am Handy.</p></div>`;
  o.querySelectorAll("[data-big]").forEach(b => b.onclick = () => { menu.big = b.dataset.big === "true"; writeStore(localStorage, "qp-menu", menu); showOnline(); });
  $("create-lobby").onclick = async () => {
    $("create-lobby").disabled = true;
    try {
      const code = Net.create(menu.big ? SEATS_BIG : SEATS_NORMAL), p = playerFrom(0);
      setAddress(code); await questionsReady; await Net.enter(code, lobbyHandlers(code)); Net.takeSeat(p);
    } catch { if ($("create-lobby")) $("create-lobby").disabled = false; toast("Die Lobby konnte nicht eröffnet werden. Versuch es noch einmal."); }
  };
};

// After a reload the running game continues
const before = session; session = null;
$("scenery").addEventListener("load", () => Board.setScenery(SCENERY));
const lobby = Net && new URLSearchParams(location.search).get("lobby")?.toUpperCase();
const saved = !lobby && before && before.mode !== "online" && !before.waiting;
if (saved) questionsReady.then(() => validate(before.s) ? begin(before, before.s) : showMenu()); else showMenu();
if (lobby) {
  if (!/^[A-Z0-9]{8}$/.test(lobby)) { setAddress(null); showNotice("Der Link ist unvollständig", "Bitte deine Freunde, dir den Link noch einmal zu schicken."); }
  else { modal(`<p class="waiting">Lobby wird geöffnet</p>`, "win"); questionsReady.then(() => Net.enter(lobby, lobbyHandlers(lobby))).then(online => online && Net.takeSeat({ name: playerFrom(0).name, fig: menu.figs[0] })); }
}
}
