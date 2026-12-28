# Byte Golf: swap the case of every ASCII letter

[![make.fun · u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/AKASHUKE/byte-golf-swap-ascii-case/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/AKASHUKE/byte-golf-swap-ascii-case/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

## Algorithm

One regex pass over the whole text: `/[a-z]/gi` matches ASCII letters
and nothing else, so digits, punctuation, spaces and every non-ASCII
character — Chinese, accented letters, `ß` — pass through untouched.
Each match flips its case with a single comparison: `c > "Z"` is true
exactly for lowercase ASCII (which sorts after the uppercase block), so
it picks `toUpperCase` for lowercase and `toLowerCase` for uppercase
without a lookup table or a branch per letter. Line structure is
preserved, empty lines stay empty, and the output ends with a single
newline. The source stays short for byte golf while still honouring the
full file I/O contract.

## I/O

Reads the first file (preferring `.in`) in `$MAKEFUN_INPUT_DIR`
(default `/input`). Writes the result to `entry.txt`, `output.txt` and
the matching `.out` file in `$MAKEFUN_OUTPUT_DIR` (default `/output`),
and prints it to stdout.

## Run

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

For example, `Hello, World 123!` becomes `hELLO, wORLD 123!` — only the
ASCII letters change sides.
