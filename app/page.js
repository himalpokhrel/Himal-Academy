import Hero from '@/components/home/Hero';
import Highlights from '@/components/home/Highlights';
import AboutPreview from '@/components/home/AboutPreview';
import MissionVision from '@/components/home/MissionVision';
import ProgramsPreview from '@/components/home/ProgramsPreview';
import PrincipalMessagePreview from '@/components/home/PrincipalMessagePreview';
import FacilitiesPreview from '@/components/home/FacilitiesPreview';
import ActivitiesPreview from '@/components/home/ActivitiesPreview';
import GalleryPreview from '@/components/home/GalleryPreview';
import AdmissionCTA from '@/components/home/AdmissionCTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <AboutPreview />
      <MissionVision />
      <ProgramsPreview />
      <PrincipalMessagePreview />
      <FacilitiesPreview />
      <ActivitiesPreview />
      <GalleryPreview />
      <AdmissionCTA />
    </main>
  );
}
