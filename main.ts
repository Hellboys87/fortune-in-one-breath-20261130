import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fortune =
  "Slow down for one breath and the noise will lose its claim on you.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), fortune + "\n", "utf8");
