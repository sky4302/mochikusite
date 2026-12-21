import { useEffect, useState } from 'react';
import { FALLBACK_PAYLOAD, type ReleasePayload } from '../shared/releaseTypes.ts';

interface ReleaseState {
  release: ReleasePayload;
  loading: boolean;
}

export function useLatestRelease(): ReleaseState {
  const [release, setRelease] = useState<ReleasePayload>(FALLBACK_PAYLOAD);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch('/api/release', { signal: controller.signal });
        if (!res.ok) {
          return;
        }
        const json = (await res.json()) as ReleasePayload;
        if (json && Array.isArray(json.assets) && json.assets.length > 0) {
          setRelease(json);
        }
      } catch {
        // Keep resilient static fallback payload when offline or aborted
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => controller.abort();
  }, []);

  return { release, loading };
}

export function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return 'Signed APK';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatCount(count: number): string {
  if (count <= 0) return '';
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return String(count);
}
