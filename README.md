# VICE RADAR — Solana pool intelligence
Built starting 3 December 2026 for Long Tail / Analytics, Data & Media. Prototype, not submitted. English interface for international judges.

## Problem
Researchers need to distinguish high market attention from thin liquidity. Radar compares 24h volume against current pool reserves, highlights descriptive thresholds, and produces copyable research briefs and CSVs. This is not a prediction or security score.

## Run locally (no dependencies)
Open `public/index.html` directly in a browser for synthetic demo mode. Or run `python -m http.server 8000 --directory public` and open http://localhost:8000. Run `node tests/model.test.cjs` for unit tests. Live mode requires Netlify functions.

## Deploy (GitHub + Netlify)
Create a new repository `vice-radar`, upload the contents of this folder (including dotfiles), then import the repository in Netlify. The checked-in netlify.toml specifies public/ and functions. Add COINGECKO_API_KEY under Netlify environment variables, scoped to functions if available. Redeploy. Do not commit keys. Use the existing free account only, confirm quota and disable/delete live deployment before complimentary access expires. Static drag-and-drop of public/ works for demo only; it does not deploy the function. No wallet or transaction required.

## How CoinGecko API is used
The backend requests the documented Pro endpoint `/api/v3/onchain/networks/solana/trending_pools` using a server-side header. It caches successful results for up to five minutes at shared caches where supported. The UI computes turnover, descriptive flags and buy share using returned pool fields. Source attribution appears in live mode and exports. The displayed retrieval timestamp is not the time of each upstream trade. Live integration has not been tested with a real key. https://docs.coingecko.com/reference/trending-pools-network

## How Solana is used
The endpoint explicitly targets Solana onchain DEX pools; pool addresses and DEX identifiers identify observed pools. No wallet, signing or funds are required. Demo rows are synthetic and do not claim to represent real Solana activity.

## Method and limitations
Turnover = 24h USD volume / current USD reserves when reserves > 0. Thresholds: reserves below $50k; turnover >=5; absolute 24h price move >=20%. These are author-selected, unvalidated thresholds, not fraud signals. Missing values stay missing. Aggregate liquidity is observed pool liquidity only, not ecosystem TVL. Trending sample is biased; volume can include wash trading. The app does not infer causation or make investment recommendations. The public endpoint may consume API quota; add stronger rate limiting if usage grows. Never use demo results as real data.

## Before submission
Claim free Analyst access by Dec 12 23:59 UTC: https://tally.so/r/4arjxO. Confirm regional eligibility and terms. Test live mode; capture 2–4 genuine screenshots; record an English screen demo <=3 min (no face required by listed rules); publish the repo; submit live URL and video by Dec 15 23:59 UTC. Verify attribution guide https://brand.coingecko.com/ and API terms. Do not resell hackathon data. Official listing: https://superteam.fun/earn/listing/long-tail-analytics-data-and-media-with-coingecko-data/.
