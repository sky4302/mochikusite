import {
  FALLBACK_ASSETS,
  FALLBACK_PAYLOAD,
  GITHUB_RELEASES_API,
  type ReleasePayload,
} from '../src/shared/releaseTypes.ts';

interface GitHubAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name: string;
  name: string;
  published_at: string;
  html_url: string;
  assets: GitHubAsset[];
}

function mapReleasePayload(release: GitHubReleaseResponse): ReleasePayload {
  const assetByName = new Map(release.assets.map((asset) => [asset.name, asset]));
  const totalDownloads = release.assets.reduce((sum, asset) => sum + (asset.download_count ?? 0), 0);

  const assets = FALLBACK_ASSETS.map((spec) => {
    const matched = assetByName.get(spec.name);
    if (!matched) {
      return spec;
    }
    return {
      ...spec,
      sizeBytes: matched.size,
      downloadCount: matched.download_count,
      url: matched.browser_download_url,
    };
  });

  return {
    tag: release.tag_name || FALLBACK_PAYLOAD.tag,
    name: release.name || release.tag_name || FALLBACK_PAYLOAD.name,
    publishedAt: release.published_at || null,
    htmlUrl: release.html_url || FALLBACK_PAYLOAD.htmlUrl,
    totalDownloads,
    source: 'live-cache',
    assets,
  };
}

async function handleReleaseRequest(request: Request, ctx: ExecutionContext): Promise<Response> {
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/release', request.url).toString(), { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  let payload: ReleasePayload = FALLBACK_PAYLOAD;

  try {
    const upstream = await fetch(GITHUB_RELEASES_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Mochiku-Site-Worker/1.0 (+https://github.com/sky4302/mochiku)',
      },
    });

    if (upstream.ok) {
      const releaseJson = (await upstream.json()) as GitHubReleaseResponse;
      payload = mapReleasePayload(releaseJson);
    }
  } catch {
    payload = FALLBACK_PAYLOAD;
  }

  const response = new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': payload.source === 'live-cache' ? 'public, max-age=300' : 'public, max-age=60',
    },
  });

  if (payload.source === 'live-cache') {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/release' && request.method === 'GET') {
      return handleReleaseRequest(request, ctx);
    }

    return env.ASSETS.fetch(request);
  },
};
