
export const config = {
  path: '/.netlify/functions/pools',
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ['ip', 'domain']
  }
};

export default async function (request) {
  const reply = (status, body, cache = false) =>
    Response.json(body, {
      status,
      headers: cache ? {
        'Cache-Control': 'public, max-age=60',
        'Netlify-CDN-Cache-Control':
          'public, max-age=300, durable'
      } : {
        'Cache-Control': 'no-store'
      }
    });

  if (request.method !== 'GET')
    return reply(405, { error: 'GET only' });

  if (new URL(request.url).search)
    return reply(400, {
      error: 'No query parameters allowed'
    });

  const key = process.env.COINGECKO_API_KEY;

  if (!key)
    return reply(503, {
      error: 'Server API key not configured'
    });

  try {
    const r = await fetch(
      'https://pro-api.coingecko.com/api/v3/onchain/networks/solana/trending_pools',
      {
        headers: { 'x-cg-pro-api-key': key },
        signal: AbortSignal.timeout(9000)
      }
    );

    if (!r.ok)
      return reply(502, {
        error: 'CoinGecko request failed (' + r.status + ')'
      });

    const j = await r.json();

    if (!Array.isArray(j.data))
      return reply(502, {
        error: 'Unexpected upstream schema'
      });

    return reply(200, {
      data: j.data,
      retrievedAt: new Date().toISOString()
    }, true);

  } catch {
    return reply(502, {
      error: 'Upstream unavailable'
    });
  }
}
