// Measures variants A-D: Lighthouse (N runs, median) + autocannon load + raw-HTML check + code size.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = import.meta.dirname;
const root = path.join(dir, "..");
const RUNS = Number(process.env.RUNS ?? 5);
const LOAD_SECONDS = Number(process.env.LOAD_SECONDS ?? 10);

const targets = [
  { id: "A", name: "HTML tĩnh", url: "http://127.0.0.1:4000/a/", files: ["html/build.mjs"], deps: 0 },
  { id: "B", name: "React SPA (Vite, CSR)", url: "http://127.0.0.1:4000/b/", files: ["spa/index.html", "spa/src/main.jsx", "spa/vite.config.js"], deps: 2 },
  { id: "C", name: "Next.js SSG", url: "http://127.0.0.1:4001/ssg", files: ["next/app/layout.js", "next/app/ssg/page.js", "next/lib/products.js"], deps: 3 },
  { id: "D", name: "Next.js SSR", url: "http://127.0.0.1:4001/ssr", files: ["next/app/layout.js", "next/app/ssr/page.js", "next/lib/products.js"], deps: 3 },
];

const median = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(url) {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await sleep(500);
  }
  throw new Error("server did not start: " + url);
}

const servers = [
  spawn(process.execPath, [path.join(dir, "server.mjs")], { stdio: "ignore" }),
  spawn(process.execPath, [path.join(root, "node_modules/next/dist/bin/next"), "start", "bench/next", "-p", "4001", "-H", "127.0.0.1"], { cwd: root, stdio: "ignore" }),
];
const stop = () => servers.forEach((s) => s.kill());
process.on("exit", stop);

await Promise.all(targets.map((t) => waitFor(t.url)));
console.log("servers up");

const lhCli = path.join(dir, "node_modules/lighthouse/cli/index.js");
const samples = Object.fromEntries(targets.map((t) => [t.id, []]));
let env = {};

for (let round = 1; round <= RUNS; round++) {
  for (const t of targets) { // interleave variants so drift hits all equally
    const r = spawnSync(process.execPath, [lhCli, t.url, "--output=json", "--output-path=stdout", "--quiet",
      "--only-categories=performance,seo", "--throttling-method=devtools", "--throttling.requestLatencyMs=165", "--throttling.downloadThroughputKbps=9000", "--throttling.uploadThroughputKbps=1500", "--throttling.cpuSlowdownMultiplier=4", "--chrome-flags=--headless=new --no-sandbox"], { maxBuffer: 200e6 });
    if (r.status !== 0) throw new Error(`lighthouse failed for ${t.id}: ${r.stderr}`);
    const lhr = JSON.parse(r.stdout.toString());
    const a = lhr.audits;
    const res = a["resource-summary"].details.items;
    const get = (type) => res.find((x) => x.resourceType === type) ?? { transferSize: 0, requestCount: 0 };
    samples[t.id].push({
      perf: lhr.categories.performance.score * 100,
      seo: lhr.categories.seo.score * 100,
      fcp: a["first-contentful-paint"].numericValue,
      lcp: a["largest-contentful-paint"].numericValue,
      tbt: a["total-blocking-time"].numericValue,
      cls: a["cumulative-layout-shift"].numericValue,
      ttfb: a["server-response-time"].numericValue,
      scriptKB: get("script").transferSize / 1024,
      totalKB: get("total").transferSize / 1024,
      requests: get("total").requestCount,
    });
    env = { lighthouse: lhr.lighthouseVersion, chrome: lhr.environment.hostUserAgent, throttling: lhr.configSettings.throttling, throttlingMethod: lhr.configSettings.throttlingMethod, formFactor: lhr.configSettings.formFactor };
    console.log(`round ${round}/${RUNS} ${t.id} lcp=${Math.round(samples[t.id].at(-1).lcp)}ms`);
  }
}

const results = [];
for (const t of targets) {
  const s = samples[t.id];
  const m = (k) => median(s.map((x) => x[k]));
  const html = spawnSync("curl", ["-s", "--compressed", t.url], { maxBuffer: 50e6, encoding: "utf8" }).stdout; // no JS executed = what a crawler sees
  const load = spawnSync(process.execPath, [path.join(dir, "node_modules/autocannon/autocannon.js"), "-c", "100", "-d", String(LOAD_SECONDS), "-j", t.url], { maxBuffer: 50e6 });
  const ac = JSON.parse(load.stdout.toString());
  const loc = t.files.map((f) => fs.readFileSync(path.join(dir, f), "utf8").split("\n").length).reduce((a, b) => a + b, 0);
  results.push({
    id: t.id, name: t.name, url: t.url,
    perf: m("perf"), seo: m("seo"), fcp: m("fcp"), lcp: m("lcp"), tbt: m("tbt"), cls: m("cls"), ttfb: m("ttfb"),
    scriptKB: m("scriptKB"), totalKB: m("totalKB"), requests: m("requests"),
    lcpRuns: s.map((x) => x.lcp),
    htmlHasContent: html.includes("Sản phẩm 50") , htmlBytes: Buffer.byteLength(html),
    rps: ac.requests.average, p50: ac.latency.p50, p99: ac.latency.p99, errors: ac.errors + ac["non2xx"],
    loc, files: t.files.length, deps: t.deps,
  });
}

fs.writeFileSync(path.join(dir, "results/results.json"), JSON.stringify({
  date: new Date().toISOString(), runs: RUNS, loadSeconds: LOAD_SECONDS, env: { ...env, node: process.version, os: `${os.type()} ${os.release()}`, cpu: os.cpus()[0].model, cores: os.cpus().length, ramGB: Math.round(os.totalmem() / 2 ** 30) }, results,
}, null, 2));
console.log("done");
stop();
