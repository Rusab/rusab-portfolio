import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SpinningTop from './SpinningTop';

export default function BeybladeTeaser() {
  return (
    <div className="relative z-10 flex justify-center px-4 pb-10">
      <Link href="/beyblade" className="group inline-flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors">
        <SpinningTop className="w-8 h-8" />
        <span>I am also a Beyblader</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
