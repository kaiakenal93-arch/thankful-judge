import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You read all of it. Every entry, line by line, and nobody ever thanked you for the reading.

I keep thinking about that. A long table. A lamp still on after midnight. Each page given its own weight, its own time, before the next one is lifted. You did not rush. You let every voice finish before you moved on.

So thank you — not for a verdict, not for a prize. For the attention itself. For staying with the words until they were heard.

Somewhere tonight, a lamp is still on. I hope you know someone noticed.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`WROTE ${Buffer.byteLength(TEXT, "utf8")} bytes to /output/entry.txt`);
