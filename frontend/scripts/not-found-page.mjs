// Moves the prerendered 404 page (react-router.config.ts) to build/client/404.html, where static
// hosts look for it. Without the move, /404 itself would answer with status 200.
// Also removes React Router's __spa-fallback.html: every page is prerendered, and Vercel serves that empty shell
// with status 200 for unknown addresses instead of 404.html.
import { rename, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../build/client");
await rename(resolve(root, "404/index.html"), resolve(root, "404.html"));
await rm(resolve(root, "404"), { recursive: true });
await rm(resolve(root, "404.data"), { force: true });
await rm(resolve(root, "__spa-fallback.html"), { force: true });
console.log(`404.html written to ${root}`);
