import fs from "node:fs";
import { slides } from "./content.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function bars(title, labels, values, cls) {
  const max = Math.max(...values);
  return `<div class="card"><h3>${esc(title)}</h3>${labels.map((l, i) => `
    <div class="bar"><span>${esc(l)}</span><div class="track"><i class="${cls}" style="width:${Math.max(values[i] / max, 0.02) * 100}%"></i></div><b>${values[i]}</b></div>`).join("")}</div>`;
}

const render = {
  title: (s) => `<div class="center"><span class="pill">${esc(s.tag)}</span><h1 class="big grad">${esc(s.title)}</h1><p class="sub">${esc(s.subtitle)}</p></div>`,
  cards: (s) => `<h2>${esc(s.title)}</h2><div class="grid c${s.cols}">${s.items.map((i) => `<div class="card"><h3>${esc(i.h)}</h3><p>${esc(i.t)}</p></div>`).join("")}</div>`,
  table: (s) => `<h2>${esc(s.title)}</h2><table><thead><tr>${s.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.rows.map((r) => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="first"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}`,
  split: (s) => `<h2>${esc(s.title)}</h2><div class="grid c2">${[s.left, s.right].map((c, k) => `<div class="card"><h3 class="${k ? "cy" : "vi"}">${esc(c.h)}</h3><ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div><p class="note">${esc(s.note)}</p>`,
  code: (s) => `<h2>${esc(s.title)}</h2><div class="grid c2"><ul class="big-list">${s.bullets.map((i) => `<li>${esc(i)}</li>`).join("")}</ul><pre>${esc(s.code)}</pre></div>`,
  chart: (s) => `<h2>${esc(s.title)}</h2><div class="grid c2">${bars(s.left.title, s.labels, s.left.values, "v")}${bars(s.right.title, s.labels, s.right.values, "c")}</div><p class="note">${esc(s.note)}</p>`,
  stats: (s) => `<h2>${esc(s.title)}</h2><div class="grid c2">${s.items.map((i) => `<div class="card stat"><b class="grad">${esc(i.v)}</b><span>${esc(i.l)}</span></div>`).join("")}</div><p class="note">${esc(s.note)}</p>`,
  end: (s) => `<div class="center"><h1 class="big grad">${esc(s.title)}</h1><p class="sub">${esc(s.subtitle)}</p><ul class="links">${s.links.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>`,
};

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Next.js — Slide seminar</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#05050a;color:#f4f4f8;font-family:Calibri,"Segoe UI",system-ui,sans-serif;overflow:hidden}
#stage{position:absolute;left:50%;top:50%;width:1280px;height:720px;transform-origin:center;background:#0b0b14;background-image:radial-gradient(700px 360px at 10% -10%,rgba(139,92,246,.25),transparent),radial-gradient(600px 360px at 100% 0,rgba(34,211,238,.15),transparent);overflow:hidden}
.slide{position:absolute;inset:0;padding:64px 80px;display:none;flex-direction:column}
.slide.on{display:flex;animation:in .35s ease}
@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
h2{font-size:46px;font-weight:800;margin-bottom:36px;letter-spacing:-.5px}
h3{font-size:25px;margin-bottom:10px}
p,li,td{font-size:22px;line-height:1.45;color:#c9c9d8}
.grid{display:grid;gap:22px}.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:repeat(3,1fr)}
.card{background:#171726;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:26px}
.vi{color:#a78bfa}.cy{color:#22d3ee}
.grad{background:linear-gradient(90deg,#a78bfa,#22d3ee 60%,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
.center{margin:auto 0;text-align:left}
.big{font-size:128px;font-weight:900;line-height:1;letter-spacing:-3px}
.sub{font-size:34px;margin-top:20px;color:#a1a1b5}
.pill{display:inline-block;border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:6px 18px;font-size:20px;color:#c9c9d8;margin-bottom:28px}
table{width:100%;border-collapse:separate;border-spacing:0 8px}
th{text-align:left;font-size:20px;color:#a78bfa;padding:6px 20px;text-transform:uppercase;letter-spacing:1px}
td{background:#171726;padding:15px 20px}td:first-child{border-radius:12px 0 0 12px}td:last-child{border-radius:0 12px 12px 0}
td.first{font-weight:700;color:#fff;font-family:Consolas,monospace}
.note{margin-top:24px;font-size:21px;color:#fbbf24}
ul{list-style:none}.card li{padding:6px 0 6px 28px;position:relative}.card li:before{content:"";position:absolute;left:0;top:17px;width:10px;height:10px;border-radius:50%;background:#8b5cf6}
.big-list li{font-size:26px;padding:14px 0 14px 34px;position:relative;color:#e7e7ee}.big-list li:before{content:"";position:absolute;left:0;top:26px;width:12px;height:12px;border-radius:50%;background:#22d3ee}
pre{background:#000;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:22px;font:18px/1.5 Consolas,monospace;color:#c9d1ff;white-space:pre-wrap}
.bar{display:grid;grid-template-columns:100px 1fr 70px;align-items:center;gap:12px;margin:16px 0;font-size:21px}
.track{height:22px;background:rgba(255,255,255,.1);border-radius:99px;overflow:hidden}.track i{display:block;height:100%;border-radius:99px}
i.v{background:linear-gradient(90deg,#8b5cf6,#c4b5fd)}i.c{background:linear-gradient(90deg,#06b6d4,#67e8f9)}.bar b{text-align:right}
.stat b{display:block;font-size:76px;line-height:1.1}.stat span{font-size:21px;color:#c9c9d8}
.links{margin-top:34px}.links li{font-size:26px;color:#22d3ee;padding:6px 0}
#bar{position:absolute;left:0;bottom:0;height:5px;background:linear-gradient(90deg,#8b5cf6,#22d3ee);transition:width .3s}
#num{position:absolute;right:28px;bottom:16px;font-size:18px;color:#6b6b80}
#notes{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.88);padding:18px 80px 26px;font-size:21px;color:#fde68a;display:none;border-top:1px solid #fbbf24}
#help{position:absolute;left:28px;bottom:16px;font-size:15px;color:#4b4b60}
@media print{@page{size:1280px 720px;margin:0}html,body{overflow:visible;height:auto}#stage{position:static;transform:none!important;height:auto;background:#0b0b14}.slide{display:flex!important;position:relative;height:720px;page-break-after:always;animation:none}#bar,#num,#help,#notes{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<div id="stage">
${slides.map((s, i) => `<section class="slide${i ? "" : " on"}" data-notes="${esc(s.notes)}">${render[s.type](s)}</section>`).join("\n")}
<div id="notes"></div><div id="help">← → chuyển slide · F toàn màn hình · N ghi chú · P in PDF</div><div id="num"></div><div id="bar"></div>
</div>
<script>
const S=[...document.querySelectorAll(".slide")],stage=document.getElementById("stage");
let i=Math.max(0,Math.min(S.length-1,(+location.hash.slice(1)||1)-1));
function fit(){const k=Math.min(innerWidth/1280,innerHeight/720);stage.style.transform="translate(-50%,-50%) scale("+k+")"}
function show(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach((s,k)=>s.classList.toggle("on",k===i));
 document.getElementById("num").textContent=(i+1)+" / "+S.length;document.getElementById("bar").style.width=((i+1)/S.length*100)+"%";
 document.getElementById("notes").textContent=S[i].dataset.notes;history.replaceState(null,"","#"+(i+1))}
addEventListener("resize",fit);fit();show(i);
addEventListener("keydown",e=>{
 if(["ArrowRight","PageDown"," ","Enter"].includes(e.key))show(i+1);
 else if(["ArrowLeft","PageUp","Backspace"].includes(e.key))show(i-1);
 else if(e.key==="Home")show(0);else if(e.key==="End")show(S.length-1);
 else if(e.key==="f"||e.key==="F")document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
 else if(e.key==="n"||e.key==="N"){const n=document.getElementById("notes");n.style.display=n.style.display==="block"?"none":"block"}
 else if(e.key==="p"||e.key==="P")print()});
stage.addEventListener("click",e=>show(e.clientX<innerWidth/3?i-1:i+1));
</script></body></html>`;
fs.writeFileSync(new URL("./seminar-nextjs.html", import.meta.url), html);
console.log("html ok", slides.length, "slides");
