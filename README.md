# Battery at Three Percent

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/marwankickup/battery-at-three-percent/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/marwankickup/battery-at-three-percent/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

An entry for the [What Your Phone Battery Really Thinks of You Wins](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1) bounty on make.fun: one line of 25 words or fewer, in the voice of a phone battery on its last 3% charge, delivering a brutally honest verdict on its owner's life choices.

The line is for everyone who has burned their last sliver of charge on the flashlight — hunting for the charger that was underneath them the whole time.

## How to run

Requires Node.js 22.18 or later. No dependencies; pure Node standard library.

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

To validate the line and print it without writing anything:

```sh
node main.ts --check
```

The output is deterministic: every run writes the same bytes.
