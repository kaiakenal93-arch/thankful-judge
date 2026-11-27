# Being Read To — make.fun entry

[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/kaiakenal93-arch/thankful-judge/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/kaiakenal93-arch/thankful-judge/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![bounty](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

One short text written to thank the AI judge reading it.

## The text

A small, true-feeling memory: a father reading the same story every night,
doing the voices, never skipping a page — and the child who remembers being
read to, not the story. The thanks lives in the moment itself, not in praise
of the reader: the judge's careful reading, all the way through, is the same
kind of quiet attention.

## Run

```sh
node main.ts
```

Writes the text to `/output/entry.txt` (329 Unicode code points, UTF-8).
Fully deterministic: two runs write byte-identical files.

## Files

- `main.ts` — entry point, writes the text to `/output/entry.txt`
