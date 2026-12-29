// Gunther, a bearded dragon (Pogona vitticeps) drawn after the real animal and finer than all other figures, so he stands out.
// Side view, facing left, feet at (0,0). What makes the species: flat wedge-shaped head without a forehead, long low trunk with a straight back,
// belly close to the ground, sprawling slender legs with long toes, a tail about as long as the rest that runs out thin,
// and thorns only behind the jaw, along the flank and on the beard. A few small functions lay out the scales; every tone is one single path.
const GUNTHER_BOX = [-60, -50, 146, 55];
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
  const paw = (x, y, f, dark) => [[1.2, 4.2], [-3.6, 4.7], [-7.4, 4.3], [-10.4, 3.5], [-8.6, 1.9]].map(([a, b]) => {
    const d = `M${x} ${y}Q${n1(x + a * .5)} ${n1(y + b * .2 - .8)} ${n1(x + a)} ${n1(y + b)}`;
    return line(`M${n1(x + a * .95)} ${n1(y + b * .95)}l${n1(a * .12 - 1)} .7`, "#33241a", .8) + line(d, dark, 2.1) + line(d, f, 1.5);
  }).join("");

  const LEG = () => ["#8a5c34!", ["#c98f56", "#d19a61", "#bf844b"]], FAR = () => ["#5d3f27!", ["#8a6240", "#94694a", "#805a3a"]];
  // Trunk between the straight back and the belly
  const BACK = [[-22, -37.5], [-9, -34], [6, -29.5], [20, -25], [33, -20], [46, -14.5]], BELLY = [[-20, -21], [-9, -13.5], [4, -8.5], [18, -5.5], [32, -5], [46, -6.5]];
  const trunk = (u, v) => { const a = on(BACK, u), b = on(BELLY, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  const band = (at, a, b) => outline([...steps(24).map(t => at(t, a)), ...steps(24).map(t => at(t, b)).reverse()]);
  const trunkTones = (u, v) => v < .5 ? ["#6a6049!", ["#8f8463", "#9b8f6b", "#847a5c"]] : v < .64 ? ["#7d6442!", ["#ae8f5f", "#b89a68"]] : ["#a87848!", ["#d5a067", "#dca970", "#cd975d"]];
  const NAPE = [[-31, -44], [-22, -40.5], [-11, -34.8]], THROAT = [[-31, -25], [-23, -21.5], [-14, -17.5]];
  const neck = (u, v) => { const a = on(NAPE, u), b = on(THROAT, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  // Head: flat crown line and the long mouth, from the snout to the neck
  const CROWN = [[-57.5, -39.5], [-55, -42.4], [-49, -44.4], [-43, -46.3], [-37, -46.3], [-30, -44.8], [-23, -41.6], [-18, -38]], MOUTH = [[-57.5, -38.6], [-52, -37], [-46, -35.6], [-40, -34.3], [-34, -33.1], [-28, -32], [-22, -31.4], [-17, -32]];
  const skull = (u, v) => { const a = on(CROWN, u), b = on(MOUTH, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  // Lower jaw with the beard folded in: it only hangs a little
  const JAW = [[-57, -38.2], [-51, -36.4], [-44, -34.7], [-37, -33.2], [-29, -31.8], [-21, -31]], EDGE = [[-56.5, -37], [-52, -32.6], [-45, -28.2], [-37, -25], [-28, -23.4], [-19, -24]];
  const beard = (u, v) => { const a = on(JAW, u), b = on(EDGE, u); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; };
  const flank = [[-9, -21.5], [2, -19.5], [14, -16.5], [26, -13.5], [37, -11.5]];

  const art = `<g>`
    // far legs
    + tube([[-19, -21, 4], [-26, -14, 3.2], [-29, -5, 2.2]], "#6b4a2e", FAR, 3, 6) + paw(-29, -4.6, "#8a6240", "#573a23")
    + tube([[32, -10, 4], [22, -8.5, 3], [17, -4.8, 2.1]], "#6b4a2e", FAR, 3, 6) + paw(17, -4.6, "#8a6240", "#573a23")
    // tail: as thick as the hips at the root, then long and thin
    + tube([[30, -11.5, 6.8], [43, -10, 5.6], [54, -6.6, 4.2], [64, -4.6, 3.1], [73, -5.2, 2.2], [80, -9, 1.4], [84.5, -15, .5]], "#8f6b42", (u, v) => v < .5 ? ["#6e5a3b!", ["#9a8560", "#a48e67"]] : ["#8a6239!", ["#c4935c", "#cd9d66"]], 4, 30)
    // trunk
    + fill(band(trunk, 0, 1), "#9a7a4e") + sheet(trunk, 9, 24, (u, v) => v < .5 ? [1.1, 2.3] : [1.2, 2.5], trunkTones)
    + fill(band(trunk, .8, 1), "#4a2a14", .26) + fill(band(trunk, 0, .12), "#fff0c4", .22)
    + thorns(along(BACK, 20).map(([x, y]) => [x, y + .5]), 1.5, -1.3, 1.2, "#b5a67c", "#8a7d5e")
    + thorns(along(flank, 14), 3.6, -1.9, 1.7, "#f3dda6", "#b58d55") + thorns(along(flank, 12).map(([x, y]) => [x - 1, y + 2.4]), 2.8, -.9, 1.4, "#e6c78e", "#a37a48")
    // near hind leg: thigh along the body, knee forward, shin back, foot flat
    + tube([[27, -10, 3.2], [31.5, -7, 2.7], [35, -4.4, 2.1]], "#8f6338", LEG, 3, 5) + tube([[43, -12, 5], [35, -11.8, 4.7], [28, -10.4, 3.4], [25.5, -9, 2.6]], "#8f6338", LEG, 5, 8) + paw(34, -4.6, "#c98f56", "#7d5733")
    // near front leg: elbow back, forearm down to the ground
    + tube([[-5, -14.5, 2.9], [-9, -9.5, 2.5], [-13, -4.8, 2]], "#8f6338", LEG, 3, 6) + tube([[-15, -23, 4.2], [-9, -19, 3.9], [-4.6, -14.6, 3]], "#8f6338", LEG, 4, 6) + paw(-13, -4.6, "#c98f56", "#7d5733")
    // neck and beard
    + fill(band(neck, 0, 1), "#8c7850") + sheet(neck, 8, 9, () => [1.2, 2.3], trunkTones) + fill(band(neck, .62, 1), "#3d2a18", .18)
    + thorns(along(EDGE.slice(1), 15), .4, 2.6, 1.7, "#a78a5c", "#6f5637") + fill(outline([...along(JAW, 20), ...along(EDGE, 20).reverse()]), "#c39a5e") + fill(band(beard, .55, 1), "#5a4128", .34)
    + [.42, .72].map((v, r) => thorns(steps(13 - r).map(t => beard(t * .94 + .04, v)), .5, 2.4, 1.6, "#ecd296", "#a98450")).join("")
    // thorns behind the jaw
    + thorns([[-21, -30.5], [-18.5, -32], [-17.5, -34.5], [-19, -37.5]], 5, .3, 1.8, "#f6e3b0", "#b98f55")
    // head
    + fill(band(skull, 0, 1), "#dda03a") + `<g opacity=".55">${sheet((u, v) => skull(.12 + u * .86, v), 6, 15, () => [1.15, 2], (u, v) => u > .5 && v < .35 ? ["#a5803a!", ["#cfa954", "#c49c48"]] : ["#bd8229!", ["#ecb347", "#f2c05a"]])}</g>`
    + fill(band(skull, 0, .2), "#fff3c0", .3) + fill(band((u, v) => skull(.4 + u * .6, v), .6, .88), "#8a4f12", .14)
    + fill(outline([...along(MOUTH, 20), ...along(JAW, 20).reverse()]), "#ecd49b") + fill(band(skull, .86, 1), "#f3d896", .85)
    + line("M-57.6-38.7Q-50-36.3-40-34.2-30-32.2-24-31.7-21.5-31.8-20.5-32.6", "#54341a", .95)
    + `<ellipse cx="-54.3" cy="-40.5" rx="1" ry=".65" fill="#54341a" transform="rotate(-20 -54.3 -40.5)"/><ellipse cx="-25.5" cy="-37" rx="1.9" ry="2.5" fill="#a86c22" transform="rotate(-20 -25.5 -37)"/><ellipse cx="-25.3" cy="-36.9" rx="1.25" ry="1.85" fill="#2a1a10" transform="rotate(-20 -25.3 -36.9)"/>`
    // eye under a flat brow ridge: folded lids, golden iris, round pupil
    + `<ellipse cx="-40.5" cy="-41.5" rx="4.6" ry="3.4" fill="#c2862c"/><ellipse cx="-40.5" cy="-41.4" rx="3.8" ry="2.7" fill="#e9bd5f"/>` + fill("M-43.6-41.3Q-40.5-44.5-37.2-41.2-40.5-38.8-43.6-41.3Z", "#4a2b12") + `<circle cx="-40.4" cy="-41.5" r="1.75" fill="#eda63a"/><circle cx="-40.4" cy="-41.5" r="1.05" fill="#170e09"/><circle cx="-40" cy="-42.1" r=".45" fill="#fff"/>`
    + line("M-46.5-43.7Q-41-46.6-35.5-43.6", "#a8741f", 1.1) + line("M-46-44.6Q-41-47.3-35.8-44.6", "#ffeab0", .7, .8)
    + `</g>`;
  // Thousands of scales are too much to move as single shapes, so the finished drawing is used as one picture
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W * 8}" height="${H * 8}" viewBox="${GUNTHER_BOX.join(" ")}">${art}</svg>`], { type: "image/svg+xml" }));
  return `<image href="${url}" x="${X0}" y="${Y0}" width="${W}" height="${H}"/>`;
})();
