# Athletic fit tracker

A gym workout tracker for phones: five goals, a plan that adapts to your body info, 3D exercise demos, guided warm-ups and stretches, suggested weights, a muscle map and personal bests. Each person has their own account.

**Open it:** https://guest0070.github.io/athletic-fit-tracker/

## Goals and body info

Athletic fit and Build muscle (5 days), Lose fat and Get stronger (4 days), Stay fit (3 days). Height and weight give a BMI, which adjusts cardio length, joint-friendly swaps and starting weights. Bands are 18.5, 23 and 27.5, from the WHO expert consultation on Asian populations (Lancet 2004). A BMI from a body composition machine can be entered instead, along with body fat and muscle mass. Body fat of 25% or more for men and 32% or more for women counts as high (American Council on Exercise chart), so extra weight that is muscle doesn't change the plan. Under 18, BMI is not used. Lose fat is not offered to people who are underweight or under 18.

People can also mark knees, lower back or shoulders to go easy on, which swaps in gentler exercises. Marking a day as Tired, or a short night or raised resting heart rate from a connected Fitbit, makes that day's workout lighter: about 10% less weight and one set less.

## How it fits together

| Part | Where |
| --- | --- |
| The app (`index.html`, 3D files) | GitHub Pages, from the `main` branch |
| Accounts and saved workouts (`worker/`) | Cloudflare Worker `athletic-fit-accounts` with a D1 database |

`index.html` is built from `src/`: edit there, then run `python3 build.py`. `sh tests/all.sh` runs every check (needs Python with Playwright, and Node 22 or later). Pushing to `main` updates the app. The Worker is separate: run `npx wrangler deploy` inside `worker/` after changing it.

## Accounts

- Sign-up needs a username and a password, no email. A recovery code is shown once and is the only way to reset a forgotten password.
- The browser runs the password through PBKDF2 (600,000 rounds) and sends only the result. The Worker keys that with a secret before storing it.
- Repeated wrong passwords are blocked for 15 minutes.
- Once the app is open, logging keeps working without a connection and syncs when it is back. The newest copy of each day wins.
- Anyone can delete their account, with all its data, in Settings.

`PEPPER` is a secret on the Worker and isn't in this repository. If it changes, every password and recovery code stops working.

## Fitbit

Reads steps, sleep, resting heart rate, active zone minutes and workouts from the Google Health API, for Fitbit Air and other bands in the Google Health app. The *Connect Fitbit* card stays hidden until the Worker has two secrets, `GOOGLE_ID` and `GOOGLE_SECRET`, from a Google Cloud OAuth client:

1. In a Google Cloud project, enable the **Google Health API**.
2. Set up the OAuth consent screen as **External**. Add the read-only scopes for activity and fitness, sleep, and health metrics and measurements.
3. Create an OAuth client of type **Web application** with the redirect address `https://guest0070.github.io/athletic-fit-tracker/`.
4. Add the client ID and secret to the Worker as secrets.
5. Publish the consent screen to production. In testing mode, Google signs people out every 7 days. Unverified apps are limited to 100 people.

Readings are passed to the phone and not stored. The Google sign-in is stored encrypted, and disconnecting revokes it.

## Credits

Muscles: BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International (fitted to our skeleton, simplified and split by fibre direction; the scripts are in `tools/muscles/`). Head, hands, shoes and skeleton: Microsoft Rocketbox (MIT). 3D engine: three.js (MIT). Font: Mona Sans (OFL). See `licenses/`.
