import { useState } from 'react';
import { DownloadSimple } from '@phosphor-icons/react';
import type { ApkArchId, ReleasePayload } from '../shared/releaseTypes.ts';
import { formatBytes, formatCount } from '../hooks/useLatestRelease.ts';

interface DownloadSectionProps {
  release: ReleasePayload;
  loading: boolean;
}

export function DownloadSection({ release, loading }: DownloadSectionProps) {
  const [selectedId, setSelectedId] = useState<ApkArchId>('universal');
  const selected = release.assets.find((asset) => asset.id === selectedId) ?? release.assets[0];
  const downloads = formatCount(release.totalDownloads);

  return (
    <section id="download" className="download band" aria-labelledby="download-heading">
      <div className="wrap split">
        <div>
          <h2 id="download-heading">Get Mochiku for Android</h2>
          <p className="section-lead">
            Choose Universal if you’re unsure. It supports all devices running Android 8.0 or later.
          </p>
          <p className="meta version" aria-busy={loading}>
            <span>{loading ? 'Checking release…' : release.tag}</span>
            {downloads && <span>{downloads} downloads</span>}
            {release.source === 'fallback' && !loading && <span>Direct GitHub links</span>}
          </p>
          {release.htmlUrl ? (
            <a className="text-action" href={release.htmlUrl} target="_blank" rel="noreferrer">
              Release notes <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
        <div className="build-picker">
          <fieldset>
            <legend>Choose a build</legend>
            {release.assets.map((asset) => (
              <label key={asset.id}>
                <input type="radio" name="architecture" value={asset.id}
                  checked={asset.id === selected.id} onChange={() => setSelectedId(asset.id)} />
                <span>{asset.label}</span>
                {asset.recommended && <small>Recommended</small>}
                <span className="meta">{formatBytes(asset.sizeBytes)}</span>
              </label>
            ))}
          </fieldset>
          <div className="build-info" aria-live="polite">
            <p className="meta">{selected.name}</p>
            <p>{selected.hint}</p>
          </div>
          {selected.url ? (
            <a className="button primary" href={selected.url} aria-label={'Download ' + selected.name}>
              <DownloadSimple size={19} weight="bold" aria-hidden="true" /> Download APK
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
