import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Brain, Facebook, Github, Instagram, Medal, Radio, ScanLine, TrendingUp } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MedalRack from '@/components/MedalRack';
import PhotoGallery from '@/components/PhotoGallery';
import ScarletStage from '@/components/ScarletStage';
import { medals } from '@/data/medals';
import { getPhotos } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'The Scarlet Blader | Rusab Sarmun',
  description: 'Rusab Sarmun is the Scarlet Blader, a Beyblade X player from Bangladesh and the maker of beyxbd.com.',
  alternates: { canonical: 'https://rusabsarmun.com/beyblade' },
  openGraph: { title: 'The Scarlet Blader', url: 'https://rusabsarmun.com/beyblade', images: ['/scarlet-blader.webp'] },
};

const socials = [
  { icon: Facebook, name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61593539014714' },
  { icon: Instagram, name: 'Instagram', href: 'https://www.instagram.com/the_scarlet_blader/' },
];

const features = [
  { icon: Radio, title: 'Live brackets', text: 'Scores and brackets that spectators follow on their phones.' },
  { icon: Medal, title: 'Blader profiles', text: 'Results, decks and medals that stay with you across events.' },
  { icon: TrendingUp, title: 'The meta', text: 'Rankings of the blades and combos Bangladesh actually plays.' },
  { icon: ScanLine, title: 'Deck scanning', text: 'Photograph a deck and a vision model suggests each blade, right in the browser.' },
];

export default function BeybladePage() {
  return (
    <ScarletStage>
      <Navigation />
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mt-6 mb-20">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            I AM THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">SCARLET BLADER</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto text-balance mb-8">
            My Blader alter ego. Very weirdly red.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-blue-500 text-blue-400 font-bold hover:bg-blue-500/10 transition-colors"
              >
                <s.icon className="w-5 h-5" /> {s.name}
              </a>
            ))}
          </div>
        </div>

        <MedalRack medals={medals} />

        <section className="bg-[#0A0A0A]/85 border border-blue-500/30 rounded-xl p-6 md:p-10">
          <Image src="/beyxbd-logo.svg" alt="BeyX BD" width={220} height={60} unoptimized className="h-12 md:h-14 w-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-bold mb-3">I made beyxbd.com</h2>
          <p className="text-gray-300 text-lg max-w-2xl mb-8">
            It&apos;s the official tournament app of the Beyblade X Bangladesh community.
          </p>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 mb-10">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <f.icon className="w-6 h-6 shrink-0 text-blue-400 mt-0.5" />
                <div>
                  <h3 className="font-bold mb-1">{f.title}</h3>
                  <p className="text-gray-400">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="https://beyxbd.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors">
              Visit beyxbd.com <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://github.com/Rusab/bey_tournament_tracker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
              <Github className="w-5 h-5" /> Run it for your own community
            </a>
          </div>
        </section>

        {/* Photos dropped into public/beyblade/ show up here. */}
        <div className="mt-12">
          <PhotoGallery photos={getPhotos('beyblade')} label="Beyblade" />
        </div>

        {/* The site's own blue, written out because this page turns the theme blues red. */}
        <div className="mt-20 text-center">
          <p className="text-gray-300 text-lg text-balance mb-4">When the beys stop spinning, I teach machines to learn.</p>
          <Link href="/" className="group inline-flex items-center gap-3 text-lg font-bold text-[#60a5fa] hover:text-[#93c5fd] transition-colors">
            <Brain className="w-6 h-6" />
            <span>Meet my researcher side</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </main>
      <Footer />
    </ScarletStage>
  );
}
