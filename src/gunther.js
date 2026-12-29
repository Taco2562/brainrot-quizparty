// Gunther, a bearded dragon drawn after the real animal. He is much finer than all other figures on purpose, so he stands out.
// Side view, facing left, feet at (0,0): flat wedge-shaped head, golden eye with folded lids, long mouth, open ear, spiny beard,
// thorns from the back of the head along the flank, sprawling legs with five clawed toes, thick ringed tail.
// The scales are laid out in rows by a few small functions; every tone ends up in one single path.
const GUNTHER_BOX = [-61, -64, 138, 69];
const GUNTHER_ART = (() => {
  const [X0, Y0, W, H] = GUNTHER_BOX;
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, n1 = v => Math.round(v * 10) / 10, n2 = v => Math.round(v * 100) / 100;
  const lerp = (a, b, t) => a + (b - a) * t;
  // Point and direction on a smooth curve through the given points (x, y and any further values), t from 0 to 1
  const on = (p, t) => {
    const n = p.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, g = k => p[Math.max(0, Math.min(n, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    return b.map((_, k) => b[k] + u * (c[k] - a[k]) / 2 + u * u * (a[k] - 2.5 * b[k] + 2 * c[k] - d[k] / 2) + u ** 3 * (1.5 * b[k] - a[k] / 2 - 1.5 * c[k] + d[k] / 2));
  };
  const outline = l => "M" + l.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L") + "Z", steps = n => Array.from({ length: n + 1 }, (_, i) => i / n);
  const fill = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const line = (d, f, w, o = 1) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  // One scale: a rounded, slightly pointed flake at (x, y) that points along (dx, dy)
  const flake = (x, y, dx, dy, w, l) => { const k = Math.hypot(dx, dy) || 1, a = dx / k, b = dy / k; return `M${n2(x - b * w)} ${n2(y + a * w)}Q${n2(x + a * l * .7 - b * w)} ${n2(y + b * l * .7 + a * w)} ${n2(x + a * l)} ${n2(y + b * l)}Q${n2(x + a * l * .7 + b * w)} ${n2(y + b * l * .7 - a * w)} ${n2(x + b * w)} ${n2(y - a * w)}Z`; };
  // A sheet of scales. at(u, v) = position, tones(u, v) = [shadow, list of tones], size(u, v) = [half width, length]
  const sheet = (at, rows, columns, size, tones) => {
    const paths = new Map(), put = (f, d) => paths.set(f, (paths.get(f) || "") + d);
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const u = (c + (r % 2) / 2 + (rnd() - .5) * .25) / columns, v = (r + .5) / rows; if (u > 1) continue;
      const [x, y] = at(u, v), [X, Y] = at(Math.min(1, u + .02), v), [w, l] = size(u, v), [shade, list] = tones(u, v), dx = X - x, dy = Y - y;
      if (!dx && !dy) continue;
      put(shade, flake(x + .35, y + .4, dx, dy, w * 1.12, l * 1.12)); put(list[Math.floor(rnd() * list.length)], flake(x, y, dx, dy, w * .84, l * .84));
    }
    return [...paths].sort((a, b) => a[0].endsWith("!") ? -1 : b[0].endsWith("!") ? 1 : 0).map(([f, d]) => fill(d, f.replace("!", ""))).join("");
  };
  // A limb or tail: middle line with radius [x, y, r], covered with rings of scales, lit from above
  const tube = (p, base, tones, rows, columns, w = .95) => {
    const round = t => Math.sqrt(1 - (1 - Math.min(1, t / .22)) ** 2) * .97 + .03;   // the upper end is rounded, like a shoulder
    const side = s => steps(24).map(t => { const [x, y, R] = on(p, t), r = R * round(t), [X, Y] = on(p, Math.min(1, t + .01)), [Z, W] = on(p, Math.max(0, t - .01)), k = Math.hypot(X - Z, Y - W) || 1; return [x - (Y - W) / k * r * s, y + (X - Z) / k * r * s]; });
    const at = (u, v) => { const [x, y, R] = on(p, u), r = R * round(u), [X, Y] = on(p, Math.min(1, u + .01)), [Z, W] = on(p, Math.max(0, u - .01)), k = Math.hypot(X - Z, Y - W) || 1, s = Math.sin((v - .5) * 2.7) / Math.sin(1.35) * .9; return [x + (Y - W) / k * r * s * -1, y + (X - Z) / k * r * s]; };
    const d = outline([...side(1), ...side(-1).reverse()]), low = outline([...side(1), ...steps(24).map(t => at(t, .72)).reverse()]), high = outline([...side(-1), ...steps(24).map(t => at(t, .24)).reverse()]);
    return fill(d, base) + sheet(at, rows, columns, u => { const r = on(p, u)[2]; return [Math.max(.45, r * 1.5 / rows * w), Math.max(1, r * 3 / rows)]; }, tones) + fill(low, "#3d2413", .24) + fill(high, "#fff1c9", .13);
  };
  const thorns = (points, dx, dy, w, light, dark) => { let a = "", b = ""; for (const [x, y] of points) { const k = .72 + rnd() * .5, X = x + dx * k + (rnd() - .5), Y = y + dy * k + (rnd() - .5), l = Math.hypot(dx, dy), p = -dy / l * w / 2, q = dx / l * w / 2; a += `M${n1(x - p)} ${n1(y - q)}Q${n1(x + dx * .3 - p * .7)} ${n1(y + dy * .3 - q * .7)} ${n1(X)} ${n1(Y)}Q${n1(x + dx * .3 + p * .7)} ${n1(y + dy * .3 + q * .7)} ${n1(x + p)} ${n1(y + q)}Z`; b += `M${n1(x)} ${n1(y)}L${n1(X)} ${n1(Y)}Q${n1(x + dx * .3 + p * .7)} ${n1(y + dy * .3 + q * .7)} ${n1(x + p)} ${n1(y + q)}Z`; } return fill(a, light) + fill(b, dark); };
  const along = (p, n) => steps(n - 1).map(t => on(p, t));
  // Foot: five long toes that point to the left, dark claws; (x, y) is the ankle
  const paw = (x, y, f, dark, light) => [[-3, 6.6, 5], [-8, 7, 3], [-13, 6, 1], [-16, 3.5, 0], [-13.5, .2, -1.5]].map(([a, b, h]) => {
    const d = `M${x} ${y}Q${n1(x + a * .55)} ${n1(y + b * .25 - 1.5)} ${n1(x + a)} ${n1(y + b)}`;
    return line(`M${n1(x + a * .95)} ${n1(y + b * .95)}q${n1(a * .1 - 1)} ${n1(.2 + h * .06)} ${n1(a * .1 - 1.6)} 1.5`, "#33241a", 1.1) + line(d, dark, 3.3) + line(d, f, 2.6) + `<path d="${d}" transform="translate(-.1 -.5)" fill="none" stroke="${light}" stroke-width="1.1" stroke-dasharray=".9 .7" opacity=".75"/>`;
  }).join("");

  const LEG = () => ["#7d5733!", ["#cf9150", "#db9f5e", "#c18247", "#e4b071"]], FAR = () => ["#573a23!", ["#8d6540", "#9a7049", "#835c39"]];
  // Trunk between the ridge of the back and the belly
  const BACK = [[-12, -49], [2, -50], [16, -47], [30, -40], [43, -31], [54, -22]], BELLY = [[-12, -24], [-2, -13], [10, -7], [24, -5], [38, -7], [52, -12]];
  const trunk = (u, v) => { const a = on(BACK, u), b = on(BELLY, u), s = v ** .92; return [lerp(a[0], b[0], s), lerp(a[1], b[1], s)]; };
  const trunkTones = (u, v) => v < .16 ? ["#5d5340!", ["#a8976d", "#96875f", "#b9a676"]] : v < .46 ? ["#4c4637!", ["#7d745c", "#8b8066", "#6f6853", "#978a69", "#b3a47c"]] : v < .6 ? ["#6d5236!", ["#a98a5c", "#b99763", "#9c7f55"]] : ["#8f6037!", ["#dda060", "#e6b06f", "#d39350", "#e9c28b"]];
  // Head: crown line and the line of the mouth, from the snout to the neck
  const CROWN = [[-61, -54], [-57, -60.5], [-49, -64], [-41, -69], [-33, -69], [-24, -65.5], [-15, -59.5], [-7, -53], [-3, -47]], MOUTH = [[-61, -51.5], [-55, -48.3], [-48, -45.6], [-40, -43.2], [-32, -40.8], [-24, -38.6], [-16, -37], [-9, -36.6], [-3, -38]];
  const skull = (u, v) => { const a = on(CROWN, u), b = on(MOUTH, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  const headShape = outline([...along(CROWN, 30), ...along(MOUTH, 30).reverse()]);
  // Beard: hangs below the jaw, its scales grow longer and more pointed towards the edge
  const EDGE = [[-57, -45], [-55.5, -37], [-51.5, -30], [-43.5, -24.5], [-33.5, -22.5], [-23.5, -23.5], [-13, -26.5], [-5, -31.5]];
  const JAW = [[-60, -50], [-54, -46.5], [-47, -44], [-39, -41.5], [-30, -39], [-21, -37], [-12, -35.5], [-4, -35.5]];
  const beard = (u, v) => { const a = on(JAW, u), b = on(EDGE, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  const beardRows = [0, 1, 2, 3, 4, 5, 6].map(r => { const v = .12 + r * .13, l = 2.1 + r * .5, lean = u => lerp(-2.6, 1.2, u); let a = "", b = "", c = ""; steps(30 - r).forEach((t, i) => { const u = Math.min(1, t + (r % 2) / 60), [x, y] = beard(u, v), k = .8 + rnd() * .45; a += flake(x + .4, y + .5, lean(u), 3, 1.15, l * k * 1.15); (i % 3 ? b += flake(x, y, lean(u), 3, .82, l * k) : c += flake(x, y, lean(u), 3, .82, l * k)); }); return fill(a, r > 3 ? "#54422f" : "#7a5a33") + fill(b, r > 4 ? "#b0976a" : r > 2 ? "#cdb07a" : "#dcb976") + fill(c, r > 3 ? "#e6d3a0" : "#efd596"); }).join("");
  const flank = [[3, -31], [10, -30.5], [18, -28], [26, -24.5], [34, -20.5], [41, -17]];

  const art = `<g transform="translate(-4 -1)scale(.86)">`
    // far legs
    + tube([[-10, -26, 6], [-18, -17, 4.6], [-24, -9, 3.2]], "#6b4a2e", FAR, 5, 9) + paw(-24, -8, "#8d6540", "#573a23", "#a87c50")
    + tube([[38, -16, 6], [27, -12, 4.5], [20, -8, 3.2]], "#6b4a2e", FAR, 5, 8) + paw(20, -7.5, "#8d6540", "#573a23", "#a87c50")
    // tail
    + tube([[34, -21, 14], [44, -19, 11], [55, -14, 8.8], [66, -9, 7], [76, -8, 5.4], [83, -14, 4.2], [84, -23, 3.1], [79, -30, 2], [73, -32, .8]], "#8a673f", (u, v) => v < .5 ? ["#5f4c32!", ["#978059", "#a68d62", "#89744f"]] : ["#7b5631!", ["#cb9052", "#d79d5c", "#bf8447"]], 7, 40)
    + thorns(along([[52, -24], [59, -19], [66, -15.5], [72, -13.5]], 7), 2.4, -2, 1.7, "#d9c08c", "#a18656")
    // trunk with shaded belly and light on the back
    + fill(outline([...along(BACK, 30), ...along(BELLY, 30).reverse()]), "#8a6a45") + sheet(trunk, 17, 32, (u, v) => v < .5 ? [1.05, 2.5] : [1.3, 2.7], trunkTones)
    + fill(outline([...steps(30).map(t => trunk(t, .74)), ...along(BELLY, 30).reverse()]), "#4a2a14", .22) + fill(outline([...along(BACK, 30), ...steps(30).map(t => trunk(t, .1)).reverse()]), "#fff0c4", .2)
    + [.13, .23, .33].map((v, i) => thorns(steps(14).map(t => trunk(Math.min(1, t * .96 + .02 + i * .02), v)), 2, -1.5, 1.3, "#d6c79a", "#8f8260")).join("")
    + thorns(along(BACK, 26).map(([x, y]) => [x, y + .6]), 1.6, -2.6, 1.7, "#c2b083", "#85785a")
    + fill(outline([...flank, ...flank.map(([x, y]) => [x - 1, y + 5]).reverse()]), "#3d2413", .2) + thorns(along(flank, 17), 4.8, -3.4, 2.1, "#f6e2ae", "#b98f55") + thorns(along(flank, 15).map(([x, y]) => [x - 1.5, y + 3]), 4.2, -2.2, 1.9, "#ecd097", "#a87f49") + thorns(along(flank, 13).map(([x, y]) => [x - 2, y + 5.6]), 3.2, -1.2, 1.6, "#e2bf85", "#9c723f")
    // near hind leg: thigh, bent knee, shin
    + tube([[36, -13.5, 4.8], [40, -9.5, 4], [42.5, -6.5, 3.2]], "#8f6338", LEG, 6, 7) + tube([[50, -23, 8.5], [43, -19.5, 8], [36, -15, 5.6], [33, -12.5, 4]], "#8f6338", LEG, 9, 12) + paw(41, -7, "#cf9150", "#7d5733", "#e6c08a")
    // near front leg: elbow turned back, hand on the ground
    + tube([[8, -17.5, 4.7], [2, -12.5, 4.2], [-5, -8, 3.2]], "#8f6338", LEG, 6, 9) + tube([[-5, -31, 6.5], [2, -26, 6.4], [8, -20, 5.2], [9, -16.5, 4]], "#8f6338", LEG, 7, 11) + paw(-5, -7.5, "#cf9150", "#7d5733", "#e6c08a")
    // neck fold in the shadow of the head
    + tube([[-20, -34, 13], [-10, -36, 13.5], [-4, -38, 11]], "#7d6441", () => ["#5a452c!", ["#a88a5a", "#b99965", "#97794c"]], 11, 9, .8) + fill("M-30-34Q-10-20 4-32L2-24Q-12-14-28-21Z", "#2f1d10", .3)
    // beard
    + fill(outline([...along(MOUTH, 30), ...along(JAW, 30).reverse()]), "#c9a465") + thorns(along(EDGE.slice(1), 26), -1.4, 3.8, 1.8, "#b89c69", "#6b5638") + fill(outline([...along(JAW, 24), ...along(EDGE, 24).reverse()]), "#6e5638") + beardRows + fill("M-55-38Q-43-28-29-28.5-14-29-5-33.5-14-25-24-22.5-34-21.5-43-24-51-29-55-38Z", "#22170f", .16) + thorns(along(EDGE.slice(0, 4), 9), -3.6, 1.6, 1.7, "#ecd49a", "#a8834e")
    // spines behind the jaw
    + thorns([[-10, -34], [-7, -34.5], [-4.5, -36], [-3, -38.5], [-2.5, -41.5], [-3, -45], [-5, -49]], 6.5, .8, 2.3, "#f8e7b8", "#bb9253") + thorns([[-8, -36], [-5.5, -38.5], [-5, -42], [-5.5, -46]], 5, .4, 1.9, "#f0d59b", "#a87f45")
    // head: plates on the crown, pale lip
    + fill(headShape, "#b57f2b") + sheet(skull, 11, 25, (u, v) => [lerp(.95, 1.25, u) * (v < .4 ? 1.12 : 1), 2.35], (u, v) => v > .88 ? ["#b98a3d!", ["#f7e0a4", "#f1d38c"]] : u > .5 && v < .3 ? ["#94702f!", ["#d3aa50", "#c79c46", "#dcb65f"]] : ["#b27a24!", ["#efb03e", "#f3bb4c", "#e59f30", "#f6c662"]])
    + fill(outline([...along(CROWN, 30), ...steps(30).map(t => skull(t, .16)).reverse()]), "#fff3c0", .28) + fill(outline([...steps(30).map(t => skull(.45 + t * .55, .55)), ...steps(30).map(t => skull(.45 + t * .55, .9)).reverse()]), "#8a4f12", .12)
    + fill("M-60.5-51Q-56-47-48-44.5-32-39-16-35.5-8-35-4-37L-5-34.5Q-14-32.5-25-35-42-39-54-45-59-48-60.5-51Z", "#e9cf94") + `<path d="M-57-47.5Q-46-42-32-38T-8-34.5" fill="none" stroke="#b08a50" stroke-width="2" stroke-dasharray=".35 1.5"/>`
    + line("M-61-51.8Q-54-47.6-46-45-31-40-17-36.8-10-35.8-7-37.5", "#4f2f16", 1.15) + line("M-59-52Q-52-48.5-45-46.2", "#fff0bd", .7, .6)
    + `<ellipse cx="-56.8" cy="-56.3" rx="1.5" ry=".95" fill="#4f2f16" transform="rotate(-28 -56.8 -56.3)"/>`
    + `<ellipse cx="-14.5" cy="-46.5" rx="3.3" ry="4.1" fill="#a86c22" transform="rotate(-24 -14.5 -46.5)"/><ellipse cx="-14.2" cy="-46.3" rx="2.2" ry="3" fill="#24160e" transform="rotate(-24 -14.2 -46.3)"/>` + line("M-17-48.5Q-15.5-51-12.5-50", "#ffe3a0", .8, .8)
    // eye: folds, lids, golden iris, round pupil
    + `<ellipse cx="-35.5" cy="-57.5" rx="8" ry="6.7" fill="#c58a2e"/><ellipse cx="-35.5" cy="-57.4" rx="7" ry="5.7" fill="#efc25f"/><ellipse cx="-35.5" cy="-57.3" rx="5.9" ry="4.6" fill="#d39a3a"/><ellipse cx="-35.5" cy="-57.2" rx="5.1" ry="3.9" fill="#f6d587"/>`
    + fill("M-40-57Q-35.5-62.2-30.8-57-35.5-52.8-40-57Z", "#4a2b12") + `<circle cx="-35.4" cy="-57.2" r="2.9" fill="#d9851f"/><circle cx="-35.4" cy="-57.2" r="2.2" fill="#f2b84b"/><circle cx="-35.4" cy="-57.2" r="1.55" fill="#170e09"/><circle cx="-34.7" cy="-58.1" r=".65" fill="#fff"/>` + line("M-40.5-57Q-35.5-62.7-30.3-57", "#7a4a1a", .9) + line("M-43-60Q-37-66.5-28-61", "#fff0b8", 1, .7) + line("M-41.5-53Q-35.5-50-29-53", "#a06a22", .8)
    + `</g>`;
  // Thousands of scales are too much to move as single shapes, so the finished drawing is used as one picture
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W * 8}" height="${H * 8}" viewBox="${GUNTHER_BOX.join(" ")}">${art}</svg>`], { type: "image/svg+xml" }));
  return `<image href="${url}" x="${X0}" y="${Y0}" width="${W}" height="${H}"/>`;
})();
