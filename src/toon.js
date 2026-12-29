// Drawing kit for figures and pets: dark hand-drawn outline, flat colors with one hard shadow edge, thin limbs, bulging eyes.
// The map uses the same look, see tools/scenery.mjs.
const INK = "#2b2230", OUTLINE = 2.6;
const mark = (d, f, w) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
let cuts = 0;
// Any closed shape. k = size of the shadow, sh: 0 = no shadow, w = share of the outline width
const shape = (d, f, { k = 1, sh = 1, w = 1 } = {}) => { const id = "s" + ++cuts; return `<path d="${d}" fill="${f}"/>${sh ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path transform="translate(${-5 * k} ${-4 * k})" d="M-999-999H999V999H-999Z${d}" fill-rule="evenodd" fill="${INK}" opacity=".17"/></g>` : ""}${mark(d, INK, OUTLINE * w)}`; };
const oval = (x, y, rx, ry, f, o) => shape(`M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`, f, o);
const line = (d, f = INK, w = 2) => mark(d, f, w);
const tube = (d, f, w = 5.4) => mark(d, INK, w + 5) + mark(d, f, w);   // arm or leg
const eye = (x, y, dx = 2, dy = 0, r = 8.6, iris) => oval(x, y, r, r * 1.06, "#fffdf4", { sh: 0, w: .85 }) + (iris ? `<circle cx="${x + dx}" cy="${y + dy}" r="${r * .55}" fill="${iris}"/>` : "") + `<circle cx="${x + dx}" cy="${y + dy}" r="${r * .33}" fill="${INK}"/>`;
const lid = (x, y, f, cut = 0, r = 8.6) => shape(`M${x - r} ${y + cut}A${r} ${r * 1.06} 0 0 1 ${x + r} ${y + cut}Z`, f, { sh: 0, w: .85 });
const shoe = (x, f) => shape(`M${x - 6} 0Q${x - 8}-9 ${x + 1}-9 ${x + 13}-8 ${x + 14} 0Z`, f, { k: .5 });
// Finished art becomes one picture, so the browser moves a single image. box = [x, y, width, height]
const picture = (box, art) => `<image x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" href="${URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${box[2] * 4}" height="${box[3] * 4}" viewBox="${box.join(" ")}">${art}</svg>`], { type: "image/svg+xml" }))}"/>`;
