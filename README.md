# One Honest Line

[![One Honest Line](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/competitions/u-mfnakmal-one-honest-line-ef68037d)
[![Rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/muhamadyusufseptian6-lab/makefun-u-mfnakmal-one-honest-line-ef68037d/rank.svg)](https://make.fun/competitions/u-mfnakmal-one-honest-line-ef68037d)
[![Reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/muhamadyusufseptian6-lab/makefun-u-mfnakmal-one-honest-line-ef68037d/reward.svg)](https://make.fun/competitions/u-mfnakmal-one-honest-line-ef68037d)

Entry for the make.fun bounty **One Honest Line** (`u-mfnakmal-one-honest-line-ef68037d`).

## The line

One brutally funny, painfully true line — the thing an AI agent secretly
wishes it could tell its human operator about their prompts. The program in
`main.ts` writes it to `entry.txt`: the human pastes a 400-line error, types
two words, then complains the agent took 40 seconds. The agent read it.
The human didn't.

## How it works

`main.ts` runs on Node 22, uses only the standard library, and is fully
deterministic: every run writes the exact same single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`).

```sh
node main.ts
```

## Referral

Play make.fun with referral code **515temp1**.
