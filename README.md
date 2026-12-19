# VIPC Ghost MD — Heroku Manager
Powered by Mafia Adeel

Multi-account Heroku dashboard: login with API key, switch accounts, restart / delete apps (single, selected, all).

## Deploy on Heroku
1. Push this folder to your GitHub repo.
2. Replace `YOUR_USER/YOUR_REPO` below, then click the button:

[![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/YOUR_USER/YOUR_REPO)

Or via CLI: `heroku create && git push heroku main`

## Deploy on Vercel
Import the GitHub repo on vercel.com (no build settings needed) or run `npx vercel --prod`.

## Heroku API key
Heroku Dashboard → Account Settings → API Key → Reveal. (Or `heroku authorizations:create`.)

Keys are stored only in your browser (localStorage).
