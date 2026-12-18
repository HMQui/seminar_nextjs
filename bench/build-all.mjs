import { execSync } from "node:child_process";
import path from "node:path";

const run = (cmd, cwd = import.meta.dirname) => execSync(cmd, { cwd, stdio: "inherit" });
run("node html/build.mjs");
run("npm install --no-audit --no-fund", path.join(import.meta.dirname, "spa"));
run("npx vite build", path.join(import.meta.dirname, "spa"));
run("npx next build bench/next", path.join(import.meta.dirname, ".."));
