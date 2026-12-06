# CricKit — India vs Sri Lanka, Dec 2026 Series Hub

**Live:** https://abhiramunni.github.io/crickit/

Six matches, two captains, one score to settle. CricKit is the fan hub for the Muthoot FinCorp white-ball series — India vs Sri Lanka, 13–27 December 2026: every fixture, both squads, your own XI, six predictions, the rivalry story and a quiz. No account, no signup — everything is saved on your device only.

## What it does

- **Live countdown** — ticking down to the first ball of the 1st ODI (Sun 13 Dec, 2:00 PM IST, Visakhapatnam).
- **Fixtures** — all six matches (3 ODIs, 3 T20Is) in a swipeable rail with venue, time and format. Tap "Watching" on any match and tick off its three match-day jobs (screen, snacks, friends).
- **Squads** — all 15 players for both teams in both formats, with roles and one-line notes. Gill captains the ODIs (Rahul deputy); Iyer captains the T20Is (Tilak deputy); Kusal Mendis leads Sri Lanka in both formats.
- **Pick your India XI** — build your XI for the 1st ODI from the 15-man squad. It checks the balance for you: exactly 11 players, at least one wicketkeeper, at least five bowling options. One-tap suggested XI included.
- **Predictor** — six calls worth 100 points (both series winners, most ODI runs, most ODI wickets, Player of the ODI series, total sixes). Score yourself after the series with the ring and verdicts.
- **The rivalry** — why this series has an edge: Sri Lanka won the last ODI series 2–0 in Aug 2024 (their first in 27 years), the 2011 World Cup final, the 1996 semi-final, and India's 3–0 T20I sweep on the same 2024 tour — plus the numbers (27 of India's 30 wickets fell to spin).
- **Quiz** — 8 questions on the rivalry with explanations; best score saved.
- **Venues** — six grounds, six moods, in plain words.
- **Guides** — ODI vs T20I, powerplay, DLS, Super Over, why spin troubled India in 2024, and how to read a scorecard.
- **Your data** — copy a series summary, remove sample picks, replay the tour, two-tap erase-all. localStorage only.

## The facts (verified 6 Dec 2026)

- Squads announced by the BCCI on 4 Dec 2026 (via ICC, The Telegraph, Economic Times).
- **Schedule:** 1st ODI Sun 13 Dec, Visakhapatnam, 2:00 PM · 2nd ODI Wed 16 Dec, Bengaluru, 2:00 PM · 3rd ODI Sat 19 Dec, Ahmedabad, 2:00 PM · 1st T20I Tue 22 Dec, Rajkot, 7:00 PM · 2nd T20I Thu 24 Dec, Cuttack, 7:00 PM · 3rd T20I Sun 27 Dec, Pune, 7:00 PM.
- **India ODI squad:** Shubman Gill (C), Rohit Sharma, Virat Kohli, Shreyas Iyer, KL Rahul (VC, WK), Ishan Kishan (WK), Ruturaj Gaikwad, Washington Sundar, Ravindra Jadeja, Nitish Kumar Reddy, Kuldeep Yadav, Jasprit Bumrah, Arshdeep Singh, Gurnoor Brar, Mohammed Siraj.
- **India T20I squad:** Abhishek Sharma, Vaibhav Sooryavanshi, Tilak Varma (VC), Shreyas Iyer (C), Axar Patel, Shahbaz Ahmed, Naman Dhir, Shivam Dube, Ishan Kishan (WK), Prabhsimran Singh (WK), Varun Chakaravarthy, Arshdeep Singh, Prince Yadav, Mohammed Siraj, Gurnoor Brar.
- **Sri Lanka ODI squad:** Kusal Mendis (c), Pathum Nissanka, Avishka Fernando, Pavan Rathnayake, Kamindu Mendis, Janith Liyanage, Sonal Dinusha, Dasun Shanaka, Wanindu Hasaranga, Dunith Wellalage, Maheesh Theekshana, Dushmantha Chameera, Asitha Fernando, Dilshan Madushanka, Eshan Malinga.
- **Sri Lanka T20I squad:** Kusal Mendis (c), Pathum Nissanka, Lahiru Udara, Sineth Jayawardena, Kamindu Mendis, Chamindu Wickramasinghe, Dasun Shanaka, Janith Liyanage, Vijayakanth Viyaskanth, Tharindu Rathnayake, Maheesh Theekshana, Dushmantha Chameera, Binura Fernando, Nuwan Thushara, Eshan Malinga.
- **Talking points:** Sanju Samson dropped from the T20Is; Shreyas Iyer replaced as ODI vice-captain by KL Rahul; Mohammed Siraj back in both squads; Jasprit Bumrah back for the ODIs.
- **Last meeting (Aug 2024, Colombo):** Sri Lanka won the ODI series 2–0 (first match tied) — first bilateral ODI series win over India in 27 years. Wellalage 5/27 in the decider; India lost 27 of 30 wickets to spin. India swept the T20Is 3–0 on the same tour.

## Hand-verified seed numbers (6 Dec 2026)

- Countdown target: 2026-12-13T14:00:00+05:30 — 7 days away on the morning of 6 Dec.
- Seeded watch: 2nd ODI (Bengaluru, 16 Dec) marked "Watching", 1 of 3 match-day jobs done.
- Suggested XI: Gill, Rohit, Kohli, Iyer, Rahul (WK), Jadeja, Sundar, Nitish Reddy, Kuldeep, Bumrah, Siraj — 11 players, 1 wicketkeeper, 5 batters, 6 bowling options. Valid.
- Predictor weights: 20 + 20 + 15 + 15 + 15 + 15 = 100.

## Honest note

CricKit carries squads and the schedule as announced on 4 Dec 2026. It does not carry live scores — check a scores app on match day. Team selections, timings and venues can change; the BCCI announcement is the source of truth.

## Tech

Single self-contained `index.html` (no backend, no build step). Photos are AI-generated warm-editorial images, referenced as repo-root `.webp` files. State lives in `localStorage` under `crickit-v1`. QA: 77/77 headless jsdom assertions, `node --check` clean, zero uncaught JS errors.
