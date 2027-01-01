'use client';

import { motion } from 'framer-motion';
import { Trophy, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { CompetitionWithPhotos } from '@/data/competitions';

export default function Achievements({ items }: { items: CompetitionWithPhotos[] }) {
  return (
    <section id="achievements" className="py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            COMPETITIONS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">AWARDS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-mono">
            {'// RECOGNITION LOG'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="holographic-card rounded-xl overflow-hidden group"
            >
              {/* Image Section */}
              {item.photos[0] && (
                <div className="relative w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 border-b border-white/10">
                  <Image
                    src={item.photos[0]}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 1024px) 400px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 p-3 rounded bg-black/50 backdrop-blur-sm border border-white/20 text-yellow-500">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>
              )}

              {/* Content Section */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex-1">
                    {item.result} - {item.name}
                  </h3>
                  <span className="ml-2 px-2 py-1 text-xs font-mono bg-white/5 text-gray-400 border border-white/10 rounded-sm shrink-0">
                    {item.date}
                  </span>
                </div>

                <div className="text-sm font-mono text-blue-400 mb-3">
                  {item.organization}
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-blue-500 text-blue-400 font-bold hover:bg-blue-500/10 transition-all font-mono tracking-wider"
            >
              VIEW ALL RECORDS
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
      </div>
    </section>
  );
}
