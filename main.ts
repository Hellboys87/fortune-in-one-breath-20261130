import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fortune =
  "One slow breath between scrolls reminds you that the feed can wait.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), fortune + "\n", "utf8");
