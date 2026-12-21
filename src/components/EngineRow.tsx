import { CaretDown } from '@phosphor-icons/react';
import { CORE_CAPABILITIES } from '../data/showcaseItems.ts';

export function EngineRow() {
  return (
    <section className="wrap split band" id="engine" aria-labelledby="engine-heading">
      <div>
        <h2 id="engine-heading">Architecture</h2>
        <p className="section-lead">
          Mochiku is an open-source fork of Komikku, built on TachiyomiSY and Mihon.
          It keeps their reader and adds a pure black OLED theme, local discovery, and offline studios.
        </p>
      </div>
      <div className="capabilities">
        {CORE_CAPABILITIES.map(({ label, detail }) => (
          <details key={label}>
            <summary>{label} <CaretDown size={18} aria-hidden="true" /></summary>
            <p>{detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
