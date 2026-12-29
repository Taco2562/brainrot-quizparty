// Shared helpers for the browser measurements: a small web server with gzip (like GitHub Pages), a browser, an automatic player
const http = require("node:http"), fs = require("node:fs"), path = require("node:path"), { gzipSync } = require("node:zlib");
const { chromium } = require("playwright");
const root = path.join(__dirname, "../.."), TYPES = { ".html": "text/html", ".js": "text/javascript", ".woff2": "font/woff2", ".jpg": "image/jpeg" };
const serve = () => new Promise(done => {
  const sent = [], server = http.createServer((q, r) => {
    const name = q.url.split("?")[0].replace(/^\/$/, "/index.html"), file = path.join(root, name);
    if (!TYPES[path.extname(file)] || !fs.existsSync(file)) return r.writeHead(404).end();
    let body = fs.readFileSync(file); const h = { "content-type": TYPES[path.extname(file)], "cache-control": "max-age=600" };
    if (/\.(html|js)$/.test(file)) { body = gzipSync(body); h["content-encoding"] = "gzip"; }
    sent.push([name, body.length]); r.writeHead(200, h).end(body);
  }).listen(0, "127.0.0.1", () => done({ url: `http://127.0.0.1:${server.address().port}/`, sent, close: () => server.close() }));
});
const launch = (args = []) => chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--enable-precise-memory-info", "--js-flags=--expose-gc", "--autoplay-policy=no-user-gesture-required", ...args] });
// Browser counters: CPU seconds of the page, heap, DOM nodes, listeners
const counters = async cdp => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map(m => [m.name, m.value]));
// Runs in the page before the game. speed > 1 shortens every timer. The player clicks whatever the game offers.
const player = ({ speed, play }) => {
  const st = window.setTimeout; if (speed > 1) window.setTimeout = (f, ms = 0, ...a) => st(f, ms / speed, ...a);
  window.__errors = []; addEventListener("error", e => __errors.push(e.message)); addEventListener("unhandledrejection", e => __errors.push(String(e.reason)));
  window.__games = 0; window.__phases = {};
  if (!play) return;
  const pick = l => l[Math.floor(Math.random() * l.length)], $ = q => [...document.querySelectorAll(q)].filter(b => !b.disabled && b.style.visibility !== "hidden" && !b.closest("[hidden]"));
  setInterval(() => {
    if ($("#rematch").length) { if (window.__stop) return; __games++; return $("#rematch")[0].click(); }
    const go = (n, l) => { if (!l.length) return false; __phases[n] = (__phases[n] || 0) + 1; pick(l).click(); return true; };
    go("ready", $("#ready")) || ($("#estimate-ok, .pad button").length && (go("pad", $(".pad button")), go("estimate", $("#estimate-ok")))) || go("feed", $("#feed")) || go("use", $("#use-card")) || go("buy", $("[data-w]")) || go("pass", $("#pass")) || go("answer", $(".ans button")) || (Math.random() < .5 && go("card", $("[data-h]"))) || go("choose", $(".cat"));
  }, Math.max(20, 400 / speed));
};
module.exports = { serve, launch, counters, player, root };
