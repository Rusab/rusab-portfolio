'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface PhotoGalleryProps {
  photos: string[];
  label: string;
}

/** Thumbnail grid that opens a full-screen viewer. */
export default function PhotoGallery({ photos, label }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const isOpen = open !== null;
  const count = photos.length;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % count));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + count) % count));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, count]);

  if (count === 0) return null;

  const button = 'p-3 rounded bg-black/60 border border-white/20 text-white hover:border-blue-500 hover:text-blue-400 transition-colors';

  return (
    <>
      <div className={`grid gap-3 ${count === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'}`}>
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${count}: ${label}`}
            className={`relative overflow-hidden rounded border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer ${count === 1 ? 'aspect-video' : 'aspect-[4/3]'}`}
          >
            <Image
              src={src}
              alt={`${label}, photo ${i + 1}`}
              fill
              sizes={count === 1 ? '(min-width: 1024px) 500px, 100vw' : '(min-width: 1024px) 260px, 50vw'}
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </button>
        ))}
      </div>

      {isOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${label} photos`}
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between gap-4 p-4">
            <span className="font-mono text-sm text-gray-300">{label} [{open + 1}/{count}]</span>
            <button type="button" autoFocus aria-label="Close" className={button} onClick={() => setOpen(null)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative flex-1 m-4 mt-0">
            <Image src={photos[open]} alt={`${label}, photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          {count > 1 && (
            <div className="flex justify-center gap-4 pb-6" onClick={(e) => e.stopPropagation()}>
              <button type="button" aria-label="Previous photo" className={button} onClick={() => setOpen((open - 1 + count) % count)}>
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" aria-label="Next photo" className={button} onClick={() => setOpen((open + 1) % count)}>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>,
        document.body,
      )}
    </>
  );
}
