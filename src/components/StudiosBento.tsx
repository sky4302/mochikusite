import { useState } from 'react';
import { motion } from 'motion/react';
import { LockKey, LockKeyOpen, MagnifyingGlassPlus, Scissors, SquaresFour } from '@phosphor-icons/react';
import { screens } from '../data/showcaseItems.ts';

const studios = [
  {
    image: screens.grid,
    icon: SquaresFour,
    description: 'Pick nine favorites from your library, arrange their covers, and save a high-resolution poster.',
  },
  {
    image: screens.print,
    icon: Scissors,
    description: 'Crop a page or a long webtoon, zoom in on the details, and add a frame or caption.',
  },
];

export function StudiosBento({ onOpen }: { onOpen: (index: number) => void }) {
  const [masked, setMasked] = useState(true);
  const PrivacyIcon = masked ? LockKey : LockKeyOpen;

  return (
    <section id="studios" className="studios band" aria-labelledby="studios-heading">
      <div className="wrap">
        <h2 id="studios-heading">Creative studios</h2>
        <p className="section-lead">Make a print or a collage right on your device. Both studios work offline.</p>
        <div className="studio-grid">
          {studios.map(({ image, icon: Icon, description }, i) => (
            <motion.article key={image.src} className="studio-card"
              initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}>
              <div className="studio-copy">
                <Icon size={26} aria-hidden="true" />
                <h3>{image.title}</h3>
                <p>{description}</p>
                <button className="text-action" onClick={() => onOpen(i)}
                  aria-label={'Try ' + image.title}>
                  <MagnifyingGlassPlus size={18} aria-hidden="true" /> Try it
                </button>
              </div>
              <div className="studio-image">
                {image.src ? <img src={image.src} alt={image.alt} loading="lazy" /> : null}
              </div>
            </motion.article>
          ))}
        </div>
        <div className="privacy">
          <div>
            <h3>Share on your terms</h3>
            <p>Hide personal details on 9:16 story cards, receipts, and passports. Try the sample here.</p>
          </div>
          <div className="privacy-demo">
            <button type="button" role="switch" aria-checked={masked} onClick={() => setMasked(!masked)}>
              <PrivacyIcon size={18} aria-hidden="true" /> Hide name and titles <span aria-hidden="true" />
            </button>
            <dl aria-live="polite">
              <div><dt>Reader</dt><dd>{masked ? 'Hidden' : 'Reader'}</dd></div>
              <div><dt>Top pick</dt><dd>{masked ? 'Hidden' : 'Starfall Horizon'}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
