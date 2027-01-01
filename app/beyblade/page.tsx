import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PhotoGallery from '@/components/PhotoGallery';
import SpinningTop from '@/components/SpinningTop';
import { getPhotos } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Beyblade | Rusab Sarmun',
  description: 'The Beyblade corner of my website.',
  alternates: { canonical: 'https://rusabsarmun.com/beyblade' },
};

export default function BeybladePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Navigation />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center mb-16">
          <SpinningTop className="w-40 h-40 md:w-56 md:h-56 mb-10" />
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            LET IT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">RIP</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl text-balance">
            When I&apos;m not training models, I play Beyblade. This is its corner of the site.
          </p>
        </div>
        {/* Photos dropped into public/beyblade/ show up here. */}
        <PhotoGallery photos={getPhotos('beyblade')} label="Beyblade" />
      </main>
      <Footer />
    </div>
  );
}
