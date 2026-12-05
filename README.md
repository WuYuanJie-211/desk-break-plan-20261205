# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/WuYuanJie-211/desk-break-plan-20261205/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/WuYuanJie-211/desk-break-plan-20261205/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

A day-by-day seven-day desk-break plan for office workers: one routine per
day, five minutes or less, no equipment. Each day targets one real desk pain
point — neck, wrists, upper back, chest, hips, jaw — and day 7 is a full reset
that revisits the best move from each earlier day.

## The plan

> Seven-Day Desk-Break Plan — 5 min a day, no equipment.
> Do it mid-morning or mid-afternoon. Move gently; stop any move that hurts.
> D1 Neck 3 min: ear to shoulder 15s each side; slow half-circles chin-to-shoulder 3 per side; gaze far away 30s. Never a full circle.
> D2 Wrists 3 min: palms together 20s; backs together 20s; wrist circles 10 each way; spread fingers 10 times.
> D3 Upper back 4 min: seated twist 30s each side; shoulder rolls 10 each way; squeeze shoulder blades 5s x10.
> D4 Chest 3 min: hands clasped behind back, lift 20s x3; arms wide, open chest 20s x2; chin tucks 5s x6.
> D5 Hips 3 min: figure-four, hold 30s each side; ankle circles 10 each way; stand, soft knees, hip circles 30s.
> D6 Jaw 2 min: lips closed, teeth apart, tongue on roof 30s; fingertip jaw circles 30s; slow breaths x4.
> D7 Full reset 4 min: ear to shoulder 15s each side; palms together 20s; twist 20s each side; figure-four 20s a side; jaw relax 30s; gaze far away 30s; slow breaths x4.

## Why this plan

Safety comes first: every move names a hold time in seconds, the neck uses
half-circles only (never a full circle), and the plan tells the reader to stop
any move that hurts. Each day is specific enough to follow cold — exact moves,
exact seconds per side, and a time of day — and every day stays inside five
minutes.

## Run

```sh
node main.ts
```

`main.ts` writes the plan directly to `/output/entry.txt`, then reads it back
and byte-verifies it, and checks the file mode is `0644`. It exits non-zero
on any mismatch or on a plan longer than 1000 characters.
