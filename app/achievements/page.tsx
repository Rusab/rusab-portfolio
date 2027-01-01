import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import CompetitionTimeline from '@/components/CompetitionTimeline';
import Footer from '@/components/Footer';
import { getCompetitions } from '@/lib/competitions';

export const metadata: Metadata = {
  title: 'Competitions & Awards | Rusab Sarmun',
  description: 'Hackathons, datathons, robotics contests and research awards, with photos.',
  alternates: { canonical: 'https://rusabsarmun.com/achievements' },
};

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navigation />
      <CompetitionTimeline items={getCompetitions()} />
      <Footer />
    </div>
  );
}
