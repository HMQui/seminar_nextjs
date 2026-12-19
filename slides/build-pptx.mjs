import pptxgen from "pptxgenjs";
import { slides } from "./content.mjs";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 in
pres.title = "Next.js: giới thiệu, demo và đo đạc";

const BG = "000000", CARD = "0A0A0A", LINE = "1F1F1F", TEXT = "EDEDED", SOFT = "A1A1A1", MUTED = "8F8F8F", VIO = "EDEDED", VIO_D = "0070F3", CYA = "52A8FF", AMB = "52A8FF";
const FONT = "Segoe UI", MONO = "Consolas";
const W = 13.33, M = 0.7;

pres.defineSlideMaster({ title: "DARK", background: { color: BG },
  slideNumber: { x: W - 1.2, y: 7.0, w: 0.7, h: 0.3, color: MUTED, fontFace: FONT, fontSize: 14, align: "right" } });

// Every text box is a real text box (accessibility); margin 0 so text aligns with shapes.
const text = (slide, str, o) => slide.addText(str, { isTextBox: true, fontFace: FONT, color: TEXT, margin: 0, valign: "top", ...o });
const title = (slide, str) => text(slide, str, { x: M, y: 0.5, w: W - 2 * M, h: 0.9, fontSize: 36, bold: true, valign: "middle" });
const note = (slide, str, y = 6.4) => str && text(slide, str, { x: M, y, w: W - 2 * M, h: 0.55, fontSize: 18, color: AMB, valign: "middle" });
const card = (slide, x, y, w, h, name) => slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: CARD }, line: { color: LINE, width: 0.75 }, objectName: name });

const render = {
  title(s, sl) {
    text(sl, s.tag, { x: M, y: 1.9, w: 6, h: 0.4, fontSize: 18, color: SOFT });
    text(sl, s.title, { x: M, y: 2.5, w: 11, h: 1.6, fontSize: 80, bold: true, color: TEXT, valign: "middle" });
    text(sl, s.subtitle, { x: M, y: 4.3, w: 10.5, h: 0.8, fontSize: 26, color: MUTED });
  },
  cards(s, sl) {
    title(sl, s.title);
    const cols = s.cols, gap = 0.3, cw = (W - 2 * M - gap * (cols - 1)) / cols;
    const rows = Math.ceil(s.items.length / cols), ch = rows === 1 ? 3.0 : rows === 2 ? 2.4 : 1.6;
    s.items.forEach((it, i) => {
      const x = M + (i % cols) * (cw + gap), y = 1.8 + Math.floor(i / cols) * (ch + gap);
      card(sl, x, y, cw, ch, `Card ${i + 1}`);
      text(sl, it.h, { x: x + 0.25, y: y + 0.2, w: cw - 0.5, h: 0.5, fontSize: 22, bold: true, color: TEXT });
      text(sl, it.t, { x: x + 0.25, y: y + 0.8, w: cw - 0.5, h: ch - 1.0, fontSize: cols === 3 ? 18 : 20, color: SOFT });
    });
  },
  table(s, sl) {
    title(sl, s.title);
    const n = s.head.length, total = W - 2 * M;
    const colW = n === 3 ? [2.4, 4.0, total - 6.4] : [6.9, total - 6.9];
    const cell = (t, o) => ({ text: t, options: { fontFace: FONT, fontSize: 20, valign: "middle", margin: [0.1, 0.2, 0.1, 0.2], ...o } });
    const rows = [
      s.head.map((h) => cell(h, { bold: true, color: MUTED, fontFace: MONO, fontSize: 16, fill: { color: BG }, border: { type: "solid", pt: 1, color: LINE } })),
      ...s.rows.map((r) => r.map((c, i) => cell(c, { color: i === 0 ? TEXT : SOFT, bold: i === 0, fill: { color: CARD }, border: { type: "solid", pt: 1, color: LINE } }))),
    ];
    sl.addTable(rows, { x: M, y: 1.7, w: total, colW, rowH: 0.72 });
    note(sl, s.note);
  },
  split(s, sl) {
    title(sl, s.title);
    const cw = (W - 2 * M - 0.4) / 2;
    [s.left, s.right].forEach((c, k) => {
      const x = M + k * (cw + 0.4);
      card(sl, x, 1.8, cw, 3.9, k ? "Client card" : "Server card");
      text(sl, c.h, { x: x + 0.3, y: 2.05, w: cw - 0.6, h: 0.6, fontSize: 22, bold: true, color: k ? CYA : VIO });
      text(sl, c.items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < c.items.length - 1, paraSpaceAfter: 10 } })),
        { x: x + 0.3, y: 2.85, w: cw - 0.6, h: 2.6, fontSize: 20, color: SOFT });
    });
    note(sl, s.note, 6.0);
  },
  code(s, sl) {
    title(sl, s.title);
    text(sl, s.bullets.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < s.bullets.length - 1, paraSpaceAfter: 14 } })),
      { x: M, y: 1.9, w: 5.0, h: 4.5, fontSize: 20, color: TEXT });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 1.8, w: W - 6.0 - M, h: 4.8, rectRadius: 0.08, fill: { color: CARD }, line: { color: LINE, width: 0.75 }, objectName: "Code panel" });
    text(sl, s.code, { x: 6.3, y: 2.0, w: W - 6.0 - M - 0.6, h: 4.4, fontFace: MONO, fontSize: 15, color: TEXT });
  },
  chart(s, sl) {
    title(sl, s.title);
    const cw = (W - 2 * M - 0.4) / 2;
    [[s.left, VIO_D], [s.right, SOFT]].forEach(([c, color], k) => {
      sl.addChart(pres.charts.BAR, [{ name: c.title, labels: s.labels, values: c.values }], {
        x: M + k * (cw + 0.4), y: 1.7, w: cw, h: 4.5, barDir: "col", chartColors: [color],
        showTitle: true, title: c.title, titleColor: TEXT, titleFontSize: 16, titleFontFace: FONT,
        showValue: true, dataLabelPosition: "outEnd", dataLabelColor: TEXT, dataLabelFontSize: 14, dataLabelFontFace: FONT,
        catAxisLabelColor: SOFT, catAxisLabelFontSize: 14, catAxisLabelFontFace: FONT,
        valAxisLabelColor: MUTED, valAxisLabelFontSize: 12, valAxisLabelFontFace: FONT,
        valGridLine: { color: LINE, size: 0.5 }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60,
      });
    });
    note(sl, s.note, 6.4);
  },
  stats(s, sl) {
    title(sl, s.title);
    const cw = (W - 2 * M - 0.3) / 2;
    s.items.forEach((it, i) => {
      const x = M + (i % 2) * (cw + 0.3), y = 1.8 + Math.floor(i / 2) * (2.0 + 0.3);
      card(sl, x, y, cw, 2.0, `Stat ${i + 1}`);
      text(sl, it.v, { x: x + 0.3, y: y + 0.2, w: cw - 0.6, h: 1.0, fontSize: 48, bold: true, color: TEXT });
      text(sl, it.l, { x: x + 0.3, y: y + 1.2, w: cw - 0.6, h: 0.7, fontSize: 18, color: SOFT });
    });
    note(sl, s.note, 6.4);
  },
  end(s, sl) {
    text(sl, s.title, { x: M, y: 2.0, w: 11, h: 1.5, fontSize: 80, bold: true, color: TEXT, valign: "middle" });
    text(sl, s.subtitle, { x: M, y: 3.6, w: 10, h: 0.7, fontSize: 26, color: MUTED });
    text(sl, s.links.map((t, i) => ({ text: t, options: { breakLine: i < s.links.length - 1, paraSpaceAfter: 8 } })), { x: M, y: 4.7, w: 11, h: 1.6, fontSize: 20, color: CYA });
  },
};

for (const s of slides) {
  const sl = pres.addSlide({ masterName: "DARK" });
  render[s.type](s, sl);
  sl.addNotes(s.notes);
}

await pres.writeFile({ fileName: new URL("./seminar-nextjs.pptx", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1") });
console.log("pptx ok");
