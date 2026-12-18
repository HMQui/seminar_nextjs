import path from "node:path";
import { fileURLToPath } from "node:url";

// Root must be the repo root: next/react are installed there, not in bench/.
export default { turbopack: { root: path.join(path.dirname(fileURLToPath(import.meta.url)), "../..") } };
