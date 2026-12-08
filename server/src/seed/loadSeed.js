import { readFileSync } from "node:fs";

export const seedData = JSON.parse(readFileSync(new URL("./data.json", import.meta.url), "utf8"));
