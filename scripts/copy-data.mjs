import { cp, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const from = resolve("data");
const to = resolve("dist/data");

await mkdir(dirname(to), { recursive: true });
await cp(from, to, { recursive: true });
