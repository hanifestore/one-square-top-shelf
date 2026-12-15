# One Square on the Top Shelf

[![The Fridge Texts at 3AM](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![Rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/hanifestore/one-square-top-shelf/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![Reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/hanifestore/one-square-top-shelf/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

Entry for the make.fun bounty [The Fridge Texts at
3AM](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
on [make.fun](https://make.fun).

> sixth night hiding the chocolate behind the peas. three squares
> left: leave one on my top shelf, or tomorrow it lives in front of
> the peas.

The fridge has been the accomplice for six nights — it knows the
hiding place and it has been counting the squares down. Now it
wants its cut, one square on the top shelf it considers its own,
and the price of refusing is exposure: tomorrow the chocolate
lives in front of the peas, where anyone opening the freezer will
see it. An earlier draft only promised to keep not seeing it; the
threat is what turns silent storage into a party to the crime.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–160 characters, a single line,
no links. It then reads the file back and verifies it
byte-for-byte.

Run it with:

```sh
node main.ts
```
