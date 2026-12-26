import { useEffect, useRef, useState } from 'react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import type { Preview } from '../data/showcaseItems.ts';

interface PreviewProps {
  items: Preview[];
  start: number;
  onClose: () => void;
}

export function PreviewDialog({ items, start, onClose }: PreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const { title, src, alt } = items[index];
  const move = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog className="viewer" ref={dialog} aria-labelledby="viewer-title"
      onCancel={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}>
      <div className="viewer-inner">
        <div className="flex items-center justify-between gap-4">
          <h2 id="viewer-title" aria-live="polite">{title}</h2>
          <button className="icon-btn" aria-label="Close preview" onClick={onClose}>
            <X size={22} />
          </button>
        </div>
        {src ? <img key={src} src={src} alt={alt} /> : null}
        <div className="viewer-nav">
          <button className="icon-btn" aria-label="Previous image" onClick={() => move(-1)}>
            <CaretLeft size={20} />
          </button>
          <span className="meta">{index + 1} / {items.length}</span>
          <button className="icon-btn" aria-label="Next image" onClick={() => move(1)}>
            <CaretRight size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
