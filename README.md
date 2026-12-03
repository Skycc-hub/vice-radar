
# VICE RADAR
### Solana Market Intelligence
Built by VICEFALLEN LAB.

**Evidence, not predictions.**

## Overview

VICE RADAR is a market intelligence dashboard designed
to help researchers explore liquidity and trading
activity across trending Solana liquidity pools.

Powered by the CoinGecko API.

## The Problem

High trading volume does not necessarily mean
deep liquidity or genuine market demand.

VICE RADAR makes these differences visible through
transparent, explainable research indicators.

## Features

- Live Solana pool data
- Interactive market visualization
- Volume-to-liquidity analysis
- Customizable signal thresholds
- Individual pool research reports
- Buy and sell transaction statistics
- Solscan integration
- Local observation history
- CSV data export
- Clearly labeled demonstration mode

## Methodology

Turnover = 24h trading volume / current pool liquidity.

Default research thresholds:

- Liquidity below $50,000
- Turnover of at least 5x
- Absolute 24h price change of at least 20%

These thresholds are descriptive research heuristics,
not validated fraud indicators or price predictions.

## Technology

- HTML5
- CSS3
- JavaScript
- CoinGecko Pro API
- Netlify Functions
- GitHub

## Security

- Server-side API authentication
- Environment variable secret storage
- Input validation
- CDN caching
- Configured rate limit: 10 requests per 60 seconds
  per IP and domain

Rate-limit configuration confirmed in deployment logs.
Runtime enforcement still requires verification.

## Data Source

CoinGecko Onchain API:
GET /api/v3/onchain/networks/solana/trending_pools

https://docs.coingecko.com/reference/trending-pools-network

## Run Locally

Open public/index.html for demonstration mode.

Alternatively:

    python -m http.server 8000 --directory public

Run model tests:

    node tests/model.test.cjs

Live mode requires a Netlify deployment and a private
COINGECKO_API_KEY environment variable.

## Live Application

https://vice-radar.netlify.app

Currently private during final testing.

## Limitations

The dashboard analyzes a sample of trending pools,
not the entire Solana market.

Upstream data may be cached. Local observations are
not a complete historical market dataset.

Hackathon API access expires on December 31, 2026.

VICE RADAR does not execute trades, require wallets,
or provide investment recommendations.

## Hackathon

CoinGecko x Superteam Solana Long Tail Hackathon.

Track: Analytics, Data & Media.

Development started: December 3, 2026.

## Vision

Make complex onchain market data transparent,
accessible and understandable.

VICEFALLEN LAB — 2026.
