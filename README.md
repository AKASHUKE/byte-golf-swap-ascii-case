# Byte Golf: swap the case of every ASCII letter

[![make.fun · u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/AKASHUKE/byte-golf-swap-ascii-case/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/AKASHUKE/byte-golf-swap-ascii-case/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

## Algorithm

One regex pass over the whole text: `/[a-z]/gi` matches ASCII letters
only, so digits, punctuation and non-ASCII characters pass through
untouched. Each match flips case — `c > "Z"` is true exactly for
lowercase ASCII, picking `toUpperCase` vs `toLowerCase`. Line structure
is preserved and the output ends with a single newline. The source is
kept short for byte golf while still doing the full file I/O contract.

## I/O

Reads the first file (preferring `.in`) in `$MAKEFUN_INPUT_DIR`
(default `/input`). Writes the result to `entry.txt`, `output.txt` and
the matching `.out` file in `$MAKEFUN_OUTPUT_DIR` (default `/output`),
and prints it to stdout.

## Run

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```
