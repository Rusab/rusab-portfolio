import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { byPublished, isPreprint, publications } from '@/data/publications';
import { projects, researchAreas } from '@/data/research';

export const metadata: Metadata = {
  title: 'Research | Rusab Sarmun',
  description: 'Research areas, papers and projects in medical imaging, biosignals and computer vision.',
  alternates: { canonical: 'https://rusabsarmun.com/research' },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            WHAT I <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">WORK ON</span>
          </h1>
          <p className="text-gray-400 text-lg font-mono">{'// PAPERS BY TOPIC'}</p>
        </div>

        <div className="space-y-6">
          {researchAreas.map((area) => {
            const papers = publications.filter((p) => p.area === area.id).sort((a, b) => b.year - a.year || byPublished(a, b));
            return (
              <section key={area.id} className="holographic-card rounded-xl p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h2 className="text-xl md:text-2xl font-bold">{area.title}</h2>
                  <span className="text-sm font-mono text-gray-400 shrink-0 pt-1">{papers.length} papers</span>
                </div>
                <p className="text-gray-400 mb-5">{area.summary}</p>
                <ul className="divide-y divide-white/10 border-t border-white/10">
                  {papers.map((p) => (
                    <li key={p.id}>
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="flex gap-4 py-3 text-gray-200 hover:text-blue-400 transition-colors">
                        <span className="font-mono text-sm text-gray-500 pt-0.5">{p.year}</span>
                        <span className="flex-1">
                          {p.title}
                          {isPreprint(p) && <span className="ml-2 font-mono text-xs text-gray-500">[preprint]</span>}
                        </span>
                        <ExternalLink className="w-4 h-4 mt-1 shrink-0 text-gray-500" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <h2 className="text-2xl md:text-4xl font-bold text-center mt-20 mb-10">PROJECTS</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="holographic-card rounded-xl p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <span className="text-sm font-mono text-gray-400 shrink-0 pt-1">{p.year}</span>
              </div>
              <p className="text-gray-400 leading-relaxed">{p.description}</p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 font-mono text-sm text-blue-400 hover:text-blue-300">
                  View code <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
