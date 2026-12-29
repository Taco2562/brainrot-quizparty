// Plays whole online games in several browsers, directly and over the relay, with reloads in between. Signaling and brokers run locally.
const { serve, launch, player } = require("./lib.cjs");
const { PeerServer } = require("peer"), WS = require("ws"), http = require("http");
const wait = ms => new Promise(r => setTimeout(r, ms));
(async()=>{
 const web=await serve(), b=await launch(["--disable-features=WebRtcHideLocalIpsWithMdns"]);
 PeerServer({port:9111,host:"127.0.0.1",path:"/",key:"peerjs"}).on("error",e=>console.log("peer",e.message));
 const {Aedes}=await import("aedes");for(const port of [9112,9113]){const aedes=await Aedes.createBroker(); const hs=http.createServer(); new WS.WebSocketServer({server:hs}).on("connection",s=>{const d=WS.createWebSocketStream(s);aedes.handle(d);d.on("error",()=>{})}); hs.listen(port,"127.0.0.1");}
 const pipe=(route,url,proto,stat)=>{const c=new WS(url,proto);const q=[];c.on("open",()=>q.splice(0).forEach(m=>c.send(m)));route.onMessage(m=>{stat.out++;stat.bytes+=m.length;c.readyState===1?c.send(m):q.push(m)});c.on("message",(m,bin)=>{try{route.send(bin?m:m.toString())}catch{}});c.on("close",()=>{try{route.close()}catch{}});route.onClose(()=>c.close());c.on("error",()=>{})};
 for(const [mode,count] of [["direct",4],["relay",3]]){
  const pages=[],stat={out:0,bytes:0};
  const join=async url=>{const c=await b.newContext({viewport:{width:900,height:700}});
   await c.route(/0\.peerjs\.com/,async r=>mode==="relay"?r.abort():r.fulfill({body:await (await fetch(r.request().url().replace(/https:\/\/0\.peerjs\.com(:443)?/,"http://127.0.0.1:9111"))).text(),headers:{"access-control-allow-origin":"*"}}));
   await c.routeWebSocket(/0\.peerjs\.com/,r=>mode==="relay"?r.close():pipe(r,r.url().replace(/wss:\/\/0\.peerjs\.com(:443)?/,"ws://127.0.0.1:9111"),undefined,stat));
   await c.routeWebSocket(/mqtt/,r=>pipe(r,"ws://127.0.0.1:"+(r.url().includes("emqx")?9112:9113),"mqtt",stat));
   const p=await c.newPage();await p.addInitScript(player,{speed:5,play:true});
   await p.addInitScript(()=>{window.__sent=[0,0,0];const o=RTCDataChannel.prototype.send;RTCDataChannel.prototype.send=function(d){const n=d.byteLength??d.length;__sent[0]++;__sent[1]+=n;__sent[2]=Math.max(__sent[2],n);return o.call(this,d)};window.__stop=true});
   await p.goto(url);pages.push(p);return p;};
  const host=await join(web.url);await host.click("[data-m=online]");await host.click("#create-lobby");await host.waitForSelector("#link-field");const link=await host.inputValue("#link-field");
  const t0=Date.now();
  for(let i=1;i<count;i++){const g=await join(link);await g.waitForSelector("#join",{timeout:40000});await g.fill("#name0","Gast"+i);await g.click("#join");await g.waitForSelector("#lobby-seats");}
  await host.waitForFunction(n=>document.querySelector("#start-lobby")?.textContent.includes(["zweit","dritt","viert"][n-2]),count,{timeout:60000});console.log(mode,"lobby full after",Date.now()-t0,"ms");
  await host.click("#start-lobby");const t=Date.now();await wait(15000);
  await pages[1].reload();console.log(mode,"guest reloaded");
  if(await pages[1].waitForSelector("#hud:not([hidden]) .pl",{timeout:40000}).then(()=>1,()=>0))console.log(mode,"guest is back in the game");else console.log("GUEST NOT BACK",await pages[1].innerText("#modal"));
  await wait(8000);await host.reload();const back=await host.waitForSelector("#hud:not([hidden]) .pl",{timeout:40000}).then(()=>1,()=>0);console.log(mode,"host back:",!!back);
  const ok=await Promise.all(pages.map(p=>p.waitForSelector("#to-menu",{timeout:400000}).then(()=>1,()=>0)));
  console.log(mode,"finished:",ok,"in s",Math.round((Date.now()-t)/1000));
  const res=[];for(const p of pages)res.push([await p.innerText("#modal h2").catch(()=>"?"),await p.evaluate(()=>[__sent,__errors,Object.keys(localStorage)])]);
  console.log(JSON.stringify(res));console.log("ws msgs",JSON.stringify(stat));
  for(const p of pages)await p.context().close();
 }
 process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
