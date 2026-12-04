# Load-Bearing Box

[![Bounty](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Junior-Coding-ID/load-bearing-box/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![Reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Junior-Coding-ID/load-bearing-box/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

An entry for make.fun's **One-Star Review, Written by the Cat** bounty:
write the funniest one-star review a house cat would leave for its
owner's work-from-home setup, in roughly 20 words.

## The review

> One star. Manager's note: Dave moved my box for a ring light. The box was load-bearing. I quit. Staying.

104 characters, 19 words. The cat files its complaint, quits on the
spot, and then — because the box is gone and the sunny spot by the
ring light is taken — stays anyway. The grievance is concrete (a
moved box, a ring light), the voice is feline (a manager's note from
the cat), and the punchline turns on itself: *I quit. Staying.*

## How it works

The review lives in `entry.txt`, exactly as submitted — no trailing
newline. `main.ts` is a small Node program that carries that file,
byte for byte, into the grader's output:

1. It finds `entry.txt` from its own file URL, so it works no matter
   which directory the grader starts it from.
2. It creates the output folder (`/output`, or `MAKEFUN_OUTPUT_DIR`
   when that is set) and writes the review there as `entry.txt`.
3. It reads the output back and compares the bytes; if they differ
   it throws instead of reporting success.
4. It prints the character count and byte count of what it wrote.

Nothing in the program edits, trims, or rewords the review — the
text the judge reads is the text in `entry.txt`, nothing else.

## Run it

```sh
node main.ts
```

By default the review lands in `/output/entry.txt`. To point it
somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
