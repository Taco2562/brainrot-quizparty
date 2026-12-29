// Measures the finished game in a real browser: node tests/browser/performance.cjs   (setup: README.md in this folder)
const { serve, launch, counters, player } = require("./lib.cjs");
const wait = ms => new Promise(r => setTimeout(r, ms)), r1 = v => Math.round(v * 10) / 10, median = l => [...l].sort((a, b) => a - b)[l.length >> 1];
const DEVICES = { desktop: { viewport: { width: 1440, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } };
(async () => {
  const web = await serve(), browser = await launch();
  const open = async (device, slow, options = {}) => {
    const context = await browser.newContext(DEVICES[device]), page = await context.newPage(), cdp = await context.newCDPSession(page);
    await cdp.send("Performance.enable"); await page.addInitScript(player, { speed: 1, play: false, ...options });
    if (slow) { await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 }); await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 75e4 / 8 }); }
    return { context, page, cdp };
  };
  // 1. Loading
  for (const [device, slow] of [["desktop", false], ["phone", true]]) {
    const runs = [];
    for (let i = 0; i < 5; i++) {
      web.sent.length = 0; const { context, page } = await open(device, slow);
      await page.addInitScript(() => { window.__long = 0; new PerformanceObserver(l => l.getEntries().forEach(e => __long += e.duration)).observe({ type: "longtask", buffered: true }); });
      await page.goto(web.url); await page.waitForFunction(() => document.querySelector("#objects [data-x]")); await wait(500);
      runs.push(await page.evaluate(() => { const n = performance.getEntriesByType("navigation")[0]; return { fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime, load: n.loadEventEnd, long: __long, nodes: document.querySelectorAll("*").length }; }));
      if (i === 4) console.log("sent:", web.sent.map(([n, b]) => `${n} ${r1(b / 1024)} KB`).join(", "), "total", r1(web.sent.reduce((a, b) => a + b[1], 0) / 1024), "KB");
      await context.close();
    }
    console.log(`load ${device}${slow ? " (4x slower CPU, 1.6 Mbit/s, 150 ms)" : ""}: menu visible ${r1(median(runs.map(x => x.fcp)))} ms, everything loaded ${r1(median(runs.map(x => x.load)))} ms, long tasks ${r1(median(runs.map(x => x.long)))} ms, ${runs[0].nodes} elements`);
  }
  // 2. Work per second in different situations
  for (const device of ["desktop", "phone"]) {
    const { context, page, cdp } = await open(device, false); await page.goto(web.url); await page.waitForFunction(() => document.querySelector("#objects [data-x]"));
    const measure = async (name, action) => {
      const a = await counters(cdp), t = Date.now(), f = page.evaluate(() => new Promise(d => { const l = []; let p = performance.now(); const go = n => { l.push(n - p); p = n; n < start + 6000 ? requestAnimationFrame(go) : d(l); }; const start = p; requestAnimationFrame(go); }));
      await action?.(); const frames = await f, b = await counters(cdp), s = (Date.now() - t) / 1000, ms = k => r1((b[k] - a[k]) * 1000 / s);
      console.log(`${device}, ${name}: main thread ${ms("TaskDuration")} ms/s (script ${ms("ScriptDuration")}, style ${ms("RecalcStyleDuration")}, layout ${ms("LayoutDuration")}), median frame ${r1(median(frames))} ms, worst ${r1(Math.max(...frames))} ms`);
    };
    await measure("menu open");
    await page.click("[data-m=local]"); await page.click("#start-game"); await page.waitForSelector(".cat"); await wait(1500);
    await page.evaluate(() => { window.__swings = 0; const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === "transform") __swings++; return o.call(this, k, v); }; });
    const swings = async name => { const n = await page.evaluate(() => { const n = __swings; __swings = 0; return n; }); console.log(`   ${n} plant updates during "${name}"`); };
    await measure("board, nobody does anything"); await swings("idle");
    if (device === "desktop") {
      const box = await page.locator("#board").boundingBox(), path = async ms => { const e = Date.now() + ms; let i = 0; while (Date.now() < e) { i++; await page.mouse.move(box.x + box.width * (.5 + .45 * Math.sin(i / 25)), box.y + box.height * (.5 + .4 * Math.cos(i / 17))); } };
      await measure("pointer brushes over the plants", () => path(5800)); await swings("pointer");
      await measure("dragging the map", async () => { await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.mouse.down(); await path(5600); await page.mouse.up(); });
      await measure("zooming", async () => { for (let i = 0; i < 90; i++) { await page.mouse.wheel(0, i % 30 < 15 ? -60 : 60); await wait(50); } });
    }
    await context.close();
  }
  // Reduced motion must switch all of it off
  { const c = await browser.newContext({ ...DEVICES.desktop, reducedMotion: "reduce" }), p = await c.newPage(); await p.goto(web.url); await wait(1500); console.log("reduced motion, running animations:", await p.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length)); await c.close(); }
  // 3. Memory over many games, timers 25x faster
  const games = +process.argv[2] || 8, { context, page, cdp } = await open("desktop", false, { speed: 25, play: true });
  const messages = []; page.on("console", m => m.type() === "error" && messages.push(m.text()));
  await page.goto(web.url); await page.click("[data-m=local]"); await page.click("#start-game");
  for (let n = 1; n <= games; n++) {
    await page.waitForFunction(k => __games >= k, n, { timeout: 240000 }); await cdp.send("HeapProfiler.collectGarbage");
    const m = await counters(cdp); console.log(`memory after game ${n}: heap ${r1(m.JSHeapUsedSize / 1048576)} MB, ${m.Nodes} nodes, ${m.JSEventListeners} listeners`);
  }
  console.log("clicked:", JSON.stringify(await page.evaluate(() => __phases)), "errors:", JSON.stringify([...await page.evaluate(() => __errors), ...messages]));
  await browser.close(); web.close();
})().catch(e => { console.error(e); process.exit(1); });
