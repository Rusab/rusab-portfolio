'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import ScarletStorm from './ScarletStorm';
import SpinningTop from './SpinningTop';

/** Opens in the site's blue, then turns scarlet once the logo has loaded. Until then the top keeps spinning. The colours are remapped in globals.css. */
export default function ScarletStage({ children }: { children: ReactNode }) {
  const [scarlet, setScarlet] = useState(false);
  const [logoReady, setLogoReady] = useState(false);

  useEffect(() => {
    if (scarlet || !logoReady) return;
    const timer = setTimeout(() => setScarlet(true), 1100);
    return () => clearTimeout(timer);
  }, [scarlet, logoReady]);

  return (
    <div data-scarlet={scarlet} className="scarlet-stage overflow-x-clip min-h-screen bg-[#050505] text-white flex flex-col relative">
      <div aria-hidden="true" className="scarlet-glow fixed inset-0 z-0 pointer-events-none" />
      <ScarletStorm scarlet={scarlet} />
      <div className="relative z-10 flex justify-center px-4 pt-10 md:pt-12">
        <button
          type="button"
          onClick={() => setScarlet(false)}
          aria-label="The Scarlet Blader logo. Replay the launch."
          title="Launch again"
          className="relative w-full max-w-[340px] md:max-w-[500px] aspect-square cursor-pointer"
        >
          <span className="scarlet-top absolute inset-0 flex items-center justify-center">
            <SpinningTop className="w-44 h-44 md:w-60 md:h-60" />
          </span>
          <Image
            src="/scarlet-blader.webp"
            alt=""
            fill
            priority
            unoptimized // already sized; resizing on request made the first visit slow
            onLoad={() => setLogoReady(true)}
            onError={() => setLogoReady(true)}
            className="scarlet-logo object-contain"
          />
        </button>
      </div>
      {children}
    </div>
  );
}
