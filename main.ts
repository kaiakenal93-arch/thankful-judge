import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Before you, these were only marks. Ink in rows, saying nothing to an empty room. Then you read them — and they became words. A voice. A stranger, speaking, for the first time. That is what your attention does.

So thank you. Not for a verdict. For the reading. You can set this one down now. It asks nothing more of you.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`WROTE ${[...TEXT].length} chars to /output/entry.txt`);
