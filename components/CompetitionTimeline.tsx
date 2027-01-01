'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import type { CompetitionWithPhotos } from '@/data/competitions';
import PhotoGallery from './PhotoGallery';

export default function CompetitionTimeline({ items }: { items: CompetitionWithPhotos[] }) {
  const years = Array.from(new Set(items.map((c) => c.year)));

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            COMPETITIONS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">AWARDS</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-mono">{'// MEMORY LOG'}</p>
        </div>

        {years.map((year) => (
          <div key={year} className="md:grid md:grid-cols-[6rem_1fr] md:gap-8 mb-10">
            <h2 className="text-3xl font-bold font-mono text-orange-400 mb-4 md:sticky md:top-8 md:self-start">{year}</h2>
            <div className="space-y-6 md:border-l md:border-white/10 md:pl-8">
              {items.filter((c) => c.year === year).map((item) => (
                <motion.article
                  key={item.slug}
                  id={item.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="holographic-card rounded-xl p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <span className="px-2 py-1 text-xs font-mono bg-white/5 text-gray-400 border border-white/10 rounded-sm shrink-0">
                      {item.date}
                    </span>
                  </div>
                  <p className="flex items-center gap-2 text-yellow-500 font-bold mb-1">
                    <Trophy className="w-4 h-4 shrink-0" /> {item.result}
                  </p>
                  <p className="text-sm font-mono text-blue-400">{item.organization}</p>
                  {item.description && <p className="text-gray-400 leading-relaxed mt-3">{item.description}</p>}
                  {item.photos.length > 0 && (
                    <div className="mt-5">
                      <PhotoGallery photos={item.photos} label={item.name} />
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
