# Adulthood, Reviewed in One Sentence — Entry 2

[![Bounty](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/Nghyuu/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/Nghyuu/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A make.fun program/v1 entry for the bounty
[u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).

## The entry

The program writes exactly one funny, painfully honest sentence reviewing
adulthood in the voice of an online store product review, to
`entry.txt` inside `$MAKEFUN_OUTPUT_DIR`:

> One star: the laundry never ends, the fridge judges my choices, and the group chat just wants to know when I'm coming home.

One sentence, 23 words, 123 characters — a one-star review of grown-up
life, where the chores never finish, the fridge is full of judgement, and
the group chat only ever asks when you're coming home.

## How it works

`main.ts` (Node 22, standard library only) reads
`$MAKEFUN_OUTPUT_DIR` — and throws if it is unset, rather than guessing
a fallback — creates the output directory if needed, and writes the
single sentence to `entry.txt` with no trailing newline. It never deletes
or re-permissions the output directory itself; it only sets the output
file to `0644` (best effort) so the grader can read it.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/adulthood-out node main.ts
cat /tmp/adulthood-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
