// Board: figures, pets, gate and camera. The landscape itself is built once by tools/scenery.mjs and arrives in scenery.js.
// The camera, the water and every figure move by CSS transforms only, so the browser shifts finished pictures instead of painting the board again.
// From back to front: sea, waves, surf, train, land, objects on it, gate, moving scenery, figures.
const Board = (() => {
  const { points, stalls, petSpots, gate, eyeAt, branchEyeAt, flashAt } = LAYOUT;   // field positions etc., filled in by the build
  const root = document.getElementById("board"), reducedMotion = matchMedia("(prefers-reduced-motion:reduce)");
  const WORLD = `viewBox="-1500 -1500 4300 3700" class="sheet" aria-hidden="true"`;
  root.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>${GRADIENTS}</defs></svg>
    <div id="world"><svg ${WORLD} id="sea"></svg><div id="water">${[0, 1].map(i => ["waves", "surf"].map(n => `<svg viewBox="-60 -140 1660 980" class="surf" aria-hidden="true" id="${n}${i}"></svg>`).join("")).join("")}<svg viewBox="-112 -36 224 40" id="train" aria-hidden="true"></svg></div><svg ${WORLD} id="land"></svg><svg ${WORLD} id="objects"></svg><svg ${WORLD}><g id="signs"></g><g id="pots"></g><g transform="${gate.at}"><g id="gate-bars">${gate.bars}</g>${gate.front}</g></svg><svg ${WORLD} id="motion"></svg><div id="pieces"></div></div>`;
  const $ = id => document.getElementById(id), world = $("world"), pieces = $("pieces");
  const r1 = v => Math.round(v * 10) / 10, px = (x, y) => `translate(${r1(x)}px,${r1(y)}px)`;

  let pets = [], positions = [0, 0], figs = [0, 1], missing = [], mapView = false, focus = 0, active = false;
  let size, cam = null, moving = [], walkId = 0, manual = false, walking = false;
  const spot = p => { const i = Math.min(GOAL - 1, Math.floor(p)), t = p - i, a = points[i], b = points[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 26]; };

  // Where every figure and pet stands for the given positions: { id: [x, y] }
  const layout = at => {
    const all = {};
    // Figures on the same field stand side by side, five and six in two rows with everybody in a gap of the other row
    at.forEach((p, i) => { const [x, y] = spot(p), group = at.map((_, k) => k).filter(k => k === i || (!missing[k] && Math.abs(at[k] - p) < 1)); n = group.indexOf(i), big = group.length > 4; all["pawn" + i] = [x + (n - (group.length - 1) / 2) * [54, 54, 54, 46, 40, 40, 40][group.length], y + 7 + (big ? n % 2 ? 20 : -20 : 0)]; });
    pets.forEach((t, n) => {
      if (t.who < 0) return all["pet" + n] = petSpots[t.field];
      const distance = 1.4 + pets.slice(0, n).filter(v => v.who === t.who).length * 1.1, p = at[t.who], [x, y] = spot(Math.max(0, p - distance));
      all["pet" + n] = [p < distance ? x + (t.who % 2 ? 1 : -1) * 50 * distance : x, y + 4];
    });
    return all;
  };
  // Whoever stands further down is in front
  const order = all => Object.keys(all).sort((a, b) => all[a][1] - all[b][1] || (a > b ? 1 : -1)).forEach((id, n) => { $(id).style.zIndex = n; });
  const draw = () => { const all = layout(positions); for (const id in all) $(id).style.transform = px(...all[id]); order(all); };
  // players who are no longer in the game
  const setHidden = w => { missing = w; positions.forEach((_, i) => { $("pawn" + i).style.display = missing[i] ? "none" : ""; }); draw(); };
  const setGate = open => { $("gate-bars").style.display = open ? "none" : ""; };
  // Sign with the food above the shop while the pet is still hungry
  const foodIcon = n => `fill="none" stroke="${PETS[n].food.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${PETS[n].food.icon}"/>`;
  // They hang beside the name of the shop where they hide no field. Second sign at the same shop: offset per shop. Behind the last shop there are no pets.
  const SECOND_SIGN = [[48, 0], [90, 0], [48, -44], [90, 0], [90, 0]];
  const drawSigns = () => { $("signs").innerHTML = pets.map((t, n) => { if (t.who >= 0 || t.gone) return ""; const l = SHOPS.findIndex(x => x[0] === t.shop), [x, y] = stalls[l], second = n && pets[0].who < 0 && !pets[0].gone && pets[0].shop === t.shop, [beside, up] = second ? SECOND_SIGN[l] : [l ? 48 : -48, 0];
    return `<g transform="translate(${r1(x + beside)} ${r1(y - 70 + up)})"><path d="M-5 14 0 22 5 14H10Q19 14 19 5V-11Q19-20 10-20H-10Q-19-20-19-11V5Q-19 14-10 14Z" fill="#fffaf0" stroke="#e3b75a" stroke-width="2"/><g transform="translate(-12 -15)" ${foodIcon(n)}</g></g>`; }).join(""); };
  const setPets = t => { pets = t; PET_ART.forEach((_, n) => { const g = $("pet" + n); g.style.display = t[n] ? "" : "none"; g.querySelector(".hunger").style.display = t[n]?.who < 0 ? "" : "none"; }); drawSigns(); draw(); };
  // What the kitty holds, written on its fields. null = no game
  const setPot = n => { $("pots").innerHTML = n === null ? "" : SPECIAL_FIELDS.pot.map(f => { const w = 11 + 5 * String(n).length; return `<g transform="translate(${points[f][0]} ${points[f][1] + 21})"><rect x="${-w}" y="-11" width="${2 * w}" height="22" rx="11" fill="#2b2539" stroke="#f4c64e" stroke-width="2.500"/><text y="6" font-size="17" text-anchor="middle" fill="#ffe08a">${n}</text></g>`; }).join(""); };
  const piece = (id, art) => `<svg id="${id}" class="piece" viewBox="-60 -130 120 150">${art}</svg>`;
  const setFigures = f => {
    figs = f; if (positions.length !== f.length) positions = f.map(() => 0);
    pieces.innerHTML = f.map((n, i) => piece("pawn" + i, `<g class="ring"><ellipse rx="58" ry="22" fill="${COLORS[i]}" fill-opacity=".45" stroke="#fff" stroke-width="5"/></g><g class="grow"><ellipse cx="8" cy="3" rx="32" ry="11" fill="#1c1408" opacity=".4"/><ellipse rx="29" ry="10" fill="${COLORS[i]}" stroke="#e3b75a" stroke-width="3"/><g transform="translate(0 2)scale(.72)"><g class="body">${FIGURES[n].icon}</g></g></g>`)).join("")
      + PET_ART.map((t, n) => piece("pet" + n, `<ellipse cx="6" cy="0" rx="${n ? 42 : 32}" ry="${n ? 5 : 7}" fill="#1c1408" opacity=".35"/><g class="body"><g transform="scale(${t.k})">${t.svg}</g></g><g class="hunger" transform="translate(0 ${n ? 26 : -4})"><path d="M-4-80 2-88H-8Q-20-88-20-100T-8-112H12Q24-112 24-100T12-88H8Z" fill="#fffaf0" stroke="#e3b75a" stroke-width="2"/><g transform="translate(-10 -112)" ${foodIcon(n)}</g></g>`)).join("");
    setPets(pets);
  };

  // ---------- Camera: [x, y, width] of the visible part of the world ----------
  const measure = () => { size = [root.clientWidth || 1, root.clientHeight || 1]; };
  const MAP = [800, -134, 1390, 816];   // middle, upper edge, width and height of everything that belongs to the game
  const isPortrait = () => size[0] / Math.max(1, size[1]) < 1.25;
  const target = (at = spot(positions[focus] ?? positions[0])) => {
    const [w, h] = size, a = w / h;
    if (!active || mapView || !isPortrait()) {
      // With three or more players a whole row of players covers the top, which must not hide the board
      if (active && figs.length > 2) { const q = Math.min(.3, 88 / h), bh = Math.max(MAP[2] / a, MAP[3] / (1 - q)); return [MAP[0] - bh * a / 2, MAP[1] - q * bh - (bh * (1 - q) - MAP[3]) / 2, bh * a]; }
      const bw = Math.max(MAP[2], MAP[3] * a); return [MAP[0] - bw / 2, MAP[1] + MAP[3] / 2 - bw / a / 2, bw]; }
    const bw = Math.max(430, Math.min(620, 520 * a)), bh = bw / a;
    return [at[0] - bw / 2, at[1] - bh * (figs.length > 2 ? .74 : .55), bw];
  };
  const view = c => { const k = size[0] / c[2]; return `translate(${-c[0] * k}px,${-c[1] * k}px) scale(${k})`; };
  const halt = () => { moving.forEach(m => m.cancel()); moving = []; };
  // The browser keeps moving pictures at the sharpness they started with. After zooming the water is therefore set up again, at the same point of its movement.
  let sharpAt = 0, sharpTimer;
  const sharpen = () => {
    const water = $("water"), running = () => water.getAnimations({ subtree: true }), times = running().map(a => a.currentTime);
    sharpAt = cam[2]; water.style.display = "none"; water.getBoundingClientRect(); water.style.display = "";
    running().forEach((a, i) => { a.currentTime = times[i]; });
  };
  const setCam = c => { cam = c; world.style.transform = view(c); clearTimeout(sharpTimer); if (Math.abs(Math.log(c[2] / (sharpAt || 1))) > .15) sharpTimer = setTimeout(sharpen, 500); };
  const panCamera = (to = target()) => {
    manual = false;
    if (reducedMotion.matches || !cam || document.hidden) { halt(); return setCam(to); }
    const from = getComputedStyle(world).transform; halt(); setCam(to);
    moving = [world.animate([{ transform: from }, { transform: view(to) }], { duration: 450, easing: "cubic-bezier(.5,1,.89,1)" })];
  };
  new ResizeObserver(() => { measure(); halt(); manual = false; setCam(target()); }).observe(root);

  // Whoever walks grows a little and stands in a pulsing ring, -1 = nobody
  let ringTimer;
  const highlight = i => { clearTimeout(ringTimer); figs.forEach((_, k) => $("pawn" + k)?.classList.toggle("walking", k === i)); };

  // The eye of the tax office looks at one figure, -1 = straight ahead
  let watched = -1;
  const gaze = (at = positions[watched] === undefined ? eyeAt : spot(positions[watched])) => {
    const dx = at[0] - eyeAt[0], dy = at[1] - 40 - eyeAt[1], far = Math.hypot(dx, dy) || 1, k = Math.min(1, far / 90);
    if ($("iris")) $("iris").style.transform = watched < 0 ? "" : `translate(${(dx / far * k * 7).toFixed(1)}px,${(dy / far * k * 3).toFixed(1)}px)`;
  };

  // The whole walk is worked out in advance and handed to the browser as one animation
  const walk = (i, to, tick) => new Promise(done => {
    const id = ++walkId, from = positions[i], duration = Math.min(2400, 330 * Math.abs(to - from));
    let c = cam;
    const arrive = () => { halt(); positions[i] = to; draw(); gaze(); setCam(c); walking = false; panCamera(); ringTimer = setTimeout(() => highlight(-1), reducedMotion.matches ? 1500 : 700); };
    highlight(i);
    if (reducedMotion.matches || document.hidden || !duration) { arrive(); return done(); }
    halt(); manual = false; walking = true;
    const n = Math.round(duration / 1000 * 60), frames = {}, camera = [], follow = !mapView && isPortrait(), z = [];   // only a phone held upright shows a part of the map and has to follow
    for (let f = 0; f <= n; f++) {
      const at = [...positions]; at[i] = from + (to - from) * f / n;
      if (follow) { const goal = target(spot(at[focus])); c = c.map((v, k) => v + (goal[k] - v) * .14); }
      if (f % 2 && f < n) continue;   // a point every 33 ms is enough, the browser fills in the rest
      const all = layout(at); z.push(all);
      for (const k in all) (frames[k] ??= []).push({ transform: px(...all[k]), offset: f / n });
      if (follow) camera.push({ transform: view(c), offset: f / n });
    }
    const still = k => frames[k].every(x => x.transform === frames[k][0].transform);
    moving = Object.keys(frames).filter(k => !still(k)).map(k => $(k).animate(frames[k], { duration, fill: "forwards" }));
    if (follow) moving.push(world.animate(camera, { duration, fill: "forwards" }));
    const timers = [], fields = Math.abs(to - from);
    for (let k = 1; k <= fields * 2; k++) timers.push(setTimeout(() => {
      if (id !== walkId) return;
      const now = z[Math.min(z.length - 1, Math.round(k / fields / 2 * (z.length - 1)))];
      order(now); if (i === watched) gaze(now["pawn" + i]); Plants.brush(...now["pawn" + i], 62, to > from ? 9 : -9); if (to > from && k % 2 === 0) tick?.(from + k / 2);
    }, duration * k / fields / 2));
    // Timers also run in a hidden tab, so the figure always reaches its target
    timers.push(setTimeout(() => { if (id === walkId) { walkId++; arrive(); } else timers.forEach(clearTimeout); done(); }, duration + 20));
  });

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  // ---------- Plants bend when the pointer or a figure brushes past them, and now and then in a gust of wind ----------
  const Plants = (() => {
    // Every plant is a spring: a push gives it speed, then it swings back to upright. Only plants that move are touched.
    let all = [], last = 0, swinging = new Set();
    const swing = now => {
      const dt = Math.min(.04, (now - last) / 1000); last = now;
      for (const t of swinging) {
        if (t.wait > 0) { t.wait -= dt; continue; }
        t.speed += (-110 * t.angle - 4.2 * t.speed) * dt; t.angle += t.speed * dt;
        if (Math.abs(t.angle) < .15 && Math.abs(t.speed) < 1.5) { t.angle = t.speed = 0; swinging.delete(t); }
        t.el.setAttribute("transform", `skewX(${t.angle.toFixed(2)})`);
      }
      if (swinging.size) requestAnimationFrame(swing);
    };
    // degrees = how far it bends at most, roughly
    const bend = (t, degrees, delay = 0) => {
      if (reducedMotion.matches || document.hidden || (delay && swinging.has(t))) return;
      t.wait = delay / 1000; t.speed = clamp(-degrees * 12.5, -300, 300);
      if (!swinging.size) { last = performance.now(); requestAnimationFrame(swing); }
      swinging.add(t);
    };
    setInterval(() => { if (!$("modal")?.hidden) return; const strength = 3 + Math.random() * 3; all.forEach(t => bend(t, strength, 1 + Math.max(0, t.x + 100) * 1.1)); }, 7000);
    return {
      grow(markup) { $("objects").innerHTML = markup; swinging.clear(); all = [...$("objects").querySelectorAll("[data-x]")].map(el => ({ el, x: +el.dataset.x, y: +el.dataset.y, angle: 0, speed: 0, wait: 0 })); },
      brush(x, y, radius, degrees) { all.forEach(t => { const d = Math.hypot(t.x - x, t.y - 18 - y); if (d < radius && Math.abs(t.speed) < 60) bend(t, degrees * (1.15 - d / radius)); }); },
    };
  })();

  // ---------- Pointer: brush over the plants, drag the map, zoom with wheel or two fingers ----------
  // The next move in the game takes the camera back. Plants rest while the map is dragged, bending them would paint the landscape again for every picture.
  const fingers = new Map();
  const toWorld = (x, y) => { const b = root.getBoundingClientRect(), k = cam[2] / size[0]; return [cam[0] + (x - b.left) * k, cam[1] + (y - b.top) * k]; };
  const look = (x, y, width) => {
    if (!manual) halt();
    manual = true; width = clamp(width, 260, Math.max(1500, 900 * size[0] / size[1])); const height = width * size[1] / size[0];
    setCam([clamp(x, -width / 2, 1600 - width / 2), clamp(y, -140 - height / 2, 760 - height / 2), width]);
  };
  const zoomAt = (x, y, factor) => { const [wx, wy] = toWorld(x, y), width = clamp(cam[2] * factor, 260, Math.max(1500, 900 * size[0] / size[1])), k = width / cam[2]; look(wx - (wx - cam[0]) * k, wy - (wy - cam[1]) * k, width); };
  // While a figure walks the camera belongs to the game
  const busy = () => !active || walking;
  root.addEventListener("wheel", e => { e.preventDefault(); if (!busy()) zoomAt(e.clientX, e.clientY, Math.exp(clamp(e.deltaY * (e.deltaMode ? 30 : 1), -120, 120) * .0022)); }, { passive: false });
  root.addEventListener("pointerdown", e => { fingers.set(e.pointerId, [e.clientX, e.clientY]); if (cam && e.pointerType === "touch") Plants.brush(...toWorld(e.clientX, e.clientY), 62, 18); try { root.setPointerCapture(e.pointerId); } catch {} });
  root.addEventListener("pointermove", e => {
    const last = fingers.get(e.pointerId), at = [e.clientX, e.clientY];
    if (cam && !last) Plants.brush(...toWorld(...at), 62, (e.movementX < 0 ? -1 : 1) * clamp(Math.abs(e.movementX) * 2, 15, 24));
    if (!last) return;
    if (!busy()) {
      const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1], k = cam[2] / size[0];
      if (other) zoomAt((at[0] + other[0]) / 2, (at[1] + other[1]) / 2, Math.hypot(last[0] - other[0], last[1] - other[1]) / Math.max(1, Math.hypot(at[0] - other[0], at[1] - other[1])));
      else look(cam[0] - (at[0] - last[0]) * k, cam[1] - (at[1] - last[1]) * k, cam[2]);
    }
    fingers.set(e.pointerId, at);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => root.addEventListener(n, e => fingers.delete(e.pointerId)));

  measure(); setFigures(figs); setCam(target());
  return {
    FIGURES, portrait, petArt, petFace, setPets, petSpot: i => petSpots[i], setPot, setGate, setFigures, walk,
    isPortrait() { measure(); return isPortrait(); },
    setScenery({ sea, waves, surf, train, land, objects, motion }) { $("land").innerHTML = land; $("sea").innerHTML = sea; $("train").innerHTML = train; waves.forEach((w, i) => { $("waves" + i).innerHTML = w; $("surf" + i).innerHTML = surf[i]; }); $("motion").innerHTML = motion; Plants.grow(objects); gaze(); },
    setPositions(o, w = []) { walkId++; walking = false; halt(); positions = [...o]; setHidden(w); gaze(); },
    watch(i) { watched = i; gaze(); },
    setHidden, highlight,
    // Short text that rises above a figure, e.g. "+3"
    shout(i, text, color, ms = 1500) {
      const [x, y] = spot(positions[i]), t = document.createElement("div");
      t.className = "shout"; t.style.cssText = `left:${x}px;top:${y - 80}px;color:${color}`; t.textContent = text; pieces.after(t);
      if (!reducedMotion.matches) t.animate([{ transform: "translate(-50%,24px)", opacity: 0 }, { transform: "translate(-50%,0)", opacity: 1, offset: 375 / ms }, ...(ms > 1500 ? [{ transform: "translate(-50%,0)", opacity: 1, offset: .8 }] : []), { transform: "translate(-50%,-26px)", opacity: 0 }], ms);
      setTimeout(() => t.remove(), ms - 50);
    },
    // The eye of the tax office at the field of figure `who` fires a laser at figure i. Resolves when it fades, at once without motion.
    zap(i, who) {
      if (reducedMotion.matches || document.hidden) return Promise.resolve();
      const at = spot(positions[who]), away = p => Math.hypot(p[0] - at[0], p[1] - at[1]), from = away(eyeAt) < away(branchEyeAt) ? eyeAt : branchEyeAt;
      const [x, y] = spot(positions[i]), dx = x - from[0], dy = y - 45 - from[1], t = document.createElement("div"), turn = `rotate(${Math.atan2(dy, dx)}rad)`;
      t.className = "laser"; t.style.cssText = `left:${from[0]}px;top:${from[1]}px;width:${Math.hypot(dx, dy)}px`; pieces.after(t);
      t.animate([{ transform: `${turn} scale(0,1)`, opacity: 1 }, { transform: `${turn} scale(1,1)`, opacity: 1, offset: .25 }, { transform: `${turn} scale(1,1.5)`, opacity: 1, offset: .5 }, { transform: `${turn} scale(1,1)`, opacity: 1, offset: .75 }, { transform: `${turn} scale(1,0)`, opacity: 0 }], 1100);
      setTimeout(() => t.remove(), 1050);
      return new Promise(r => setTimeout(r, 800));
    },
    // The speed camera goes off
    flash() {
      const t = document.createElement("div");
      t.className = "flash"; t.style.cssText = `left:${flashAt[0]}px;top:${flashAt[1]}px`; pieces.after(t);
      if (!reducedMotion.matches) t.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: .15 }, { transform: "scale(1.15)", opacity: 0 }], 650);
      setTimeout(() => t.remove(), 600);
    },
    setFocus(i) { focus = i; figs.forEach((_, k) => $("pawn" + k).classList.toggle("on", k === i)); panCamera(); },
    setActive(a) { active = a; mapView = false; panCamera(); },
    toggleMap() { mapView = manual ? mapView : !mapView; panCamera(); return mapView; },
  };
})();
