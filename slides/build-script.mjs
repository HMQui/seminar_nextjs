import fs from "node:fs";
import { parts as partNames, slides } from "./content.mjs";

let t = 0;
const parts = slides.map((s, i) => {
  const from = t;
  t += s.min;
  const head = s.part && s.part !== slides[i - 1].part ? `# Phần ${s.part}. ${partNames[s.part - 1]}\n\n` : "";
  return `${head}## Slide ${i + 1}. ${s.title}\n\n_Phút ${from} đến ${t}_\n\n${s.notes.replace(/\r?\n+/g, "\n\n")}\n\n**Bản ngắn:**\n\n${s.short.split(/\r?\n/).map((l) => `> ${l}`).join("\n>\n")}\n`;
});
fs.writeFileSync(new URL("./SCRIPT.md", import.meta.url), `# Lời thuyết trình\n\nTổng ${slides.length} slide, khoảng ${t} phút gồm demo và hỏi đáp.\n\n${parts.join("\n")}`);
console.log("script ok", slides.length, "slides,", t, "min");
