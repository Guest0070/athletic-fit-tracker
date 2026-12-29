# Athletic fit tracker

A five-day gym workout tracker for phones: 3D exercise demos, guided warm-ups and stretches, suggested weights, a muscle map and personal bests. Each person has their own account.

**Open it:** https://guest0070.github.io/athletic-fit-tracker/

## How it fits together

| Part | Where |
| --- | --- |
| The app (`index.html`, 3D files) | GitHub Pages, from the `main` branch |
| Accounts and saved workouts (`worker/`) | Cloudflare Worker `athletic-fit-accounts` with a D1 database |

Pushing to `main` updates the app. The Worker is separate: run `npx wrangler deploy` inside `worker/` after changing it.

## Accounts

- Sign-up needs a username and a password, no email. A recovery code is shown once and is the only way to reset a forgotten password.
- The browser runs the password through PBKDF2 (600,000 rounds) and sends only the result. The Worker keys that with a secret before storing it.
- Repeated wrong passwords are blocked for 15 minutes.
- Once the app is open, logging keeps working without a connection and syncs when it is back. The newest copy of each day wins.
- Anyone can delete their account, with all its data, in Settings.

`PEPPER` is a secret on the Worker and isn't in this repository. If it changes, every password and recovery code stops working.

## Credits

3D character: Microsoft Rocketbox (MIT). 3D engine: three.js (MIT). Font: Figtree (OFL). See `licenses/`.
