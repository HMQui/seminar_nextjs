import { writeFileSync } from "node:fs";
import { products, css, title, description } from "../common/products.mjs";

const items = products.map((p) => `<li><h2>${p.name}</h2><p>${p.desc}</p><b>${p.price.toLocaleString("vi-VN")}đ</b></li>`).join("");
writeFileSync(new URL("./index.html", import.meta.url),
`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><style>${css}</style></head><body><main><h1>${title}</h1><ul>${items}</ul></main></body></html>`);

// The SPA shell shares the same <head> so SEO metadata and CSS are identical across variants.
writeFileSync(new URL("../spa/index.html", import.meta.url),
`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><style>${css}</style></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>`);
