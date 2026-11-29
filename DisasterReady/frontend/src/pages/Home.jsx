import Hero from '../components/home/Hero';
import Intro from '../components/home/Intro';
import ExploreSection from '../components/home/ExploreSection';
import BeforeDuringAfter from '../components/home/BeforeDuringAfter';
import KitTeaser from '../components/home/KitTeaser';
import LearnTeasers from '../components/home/LearnTeasers';
import CalendarSection from '../components/home/CalendarSection';
import EmergencySection from '../components/home/EmergencySection';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ExploreSection />
      <BeforeDuringAfter />
      <KitTeaser />
      <LearnTeasers />
      <CalendarSection />
      <EmergencySection />
    </>
  );
}
