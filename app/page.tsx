import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Publications from '@/components/Publications';
import BodyMap from '@/components/BodyMap';
import ResearchInterests from '@/components/ResearchInterests';
import Experience from '@/components/Experience';
import Robotics from '@/components/Robotics';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MatrixRain from '@/components/MatrixRain';
import SectionIndicator from '@/components/SectionIndicator';
import BeybladeTeaser from '@/components/BeybladeTeaser';
import { getCompetitions } from '@/lib/competitions';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white relative">
      <MatrixRain />
      <Navigation />
      <SectionIndicator />
      <div id="hero" className="lg:min-h-screen lg:snap-start">
        <Hero />
      </div>
      <div id="publications" className="lg:min-h-screen lg:snap-start lg:flex lg:items-center lg:justify-center w-full">
        <Publications featured />
      </div>
      <div id="research" className="lg:snap-start w-full">
        <BodyMap />
        <ResearchInterests />
      </div>
      <div id="experience" className="lg:min-h-screen lg:snap-start lg:flex lg:items-center lg:justify-center w-full">
        <Experience />
      </div>
      <div id="robotics" className="lg:min-h-screen lg:snap-start lg:flex lg:items-center lg:justify-center w-full">
        <Robotics limit={3} />
      </div>
      <div id="achievements" className="lg:min-h-screen lg:snap-start lg:flex lg:items-center lg:justify-center w-full">
        <Achievements items={getCompetitions().filter((c) => c.featured)} />
      </div>
      <div id="contact" className="lg:min-h-screen lg:snap-start lg:flex lg:items-center lg:flex-col lg:justify-center w-full">
        <Contact />
        <BeybladeTeaser />
        <Footer />
      </div>
    </div>
  );
}
