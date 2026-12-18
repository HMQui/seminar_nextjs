// Serves variant A (/a/), variant B (/b/) and the simulated slow API used by B.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { products } from "./common/products.mjs";

const dir = import.meta.dirname;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

function send(req, res, type, body) {
  const gz = /gzip/.test(req.headers["accept-encoding"] || "") && /text|json|javascript|css/.test(type);
  const headers = { "content-type": type };
  if (gz) { headers["content-encoding"] = "gzip"; body = zlib.gzipSync(body); }
  res.writeHead(200, headers);
  res.end(body);
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x").pathname;
  if (url === "/api/products") {
    return setTimeout(() => send(req, res, types[".json"], JSON.stringify(products)), 500);
  }
  let file;
  if (url === "/a" || url === "/a/") file = path.join(dir, "html/index.html");
  else if (url === "/b" || url === "/b/") file = path.join(dir, "spa/dist/index.html");
  else if (url.startsWith("/b/")) file = path.join(dir, "spa/dist", path.normalize(url.slice(3)).replace(/^(\.\.[\\/])+/, ""));
  if (!file || !fs.existsSync(file)) { res.writeHead(404); return res.end("not found"); }
  send(req, res, types[path.extname(file)] || "application/octet-stream", fs.readFileSync(file));
}).listen(4000, "127.0.0.1", () => console.log("bench server on :4000"));
