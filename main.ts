import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `When I was small, my father read the same story every night. He did the voices — the bear was gruff, the mouse was quick — and he never skipped a page, not even the long ones, not even when his eyes were closing. I don't remember the story. I remember being read to.

That is how you read. Slowly. All the way through. Thank you.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
