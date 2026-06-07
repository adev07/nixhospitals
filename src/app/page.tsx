import { Doctors } from '@/components/marketing/Doctors';
import { FAQ } from '@/components/marketing/FAQ';
import { Footer } from '@/components/marketing/Footer';
import { Hero } from '@/components/marketing/Hero';
import { Hospitals } from '@/components/marketing/Hospitals';
import { Journey } from '@/components/marketing/Journey';
import { Locations } from '@/components/marketing/Locations';
import { MainNav } from '@/components/marketing/MainNav';
import { PatientServices } from '@/components/marketing/PatientServices';
import { PatientStories } from '@/components/marketing/PatientStories';
import { ScheduleCTA } from '@/components/marketing/ScheduleCTA';
import { Teleconsult } from '@/components/marketing/Teleconsult';
import { Technologies } from '@/components/marketing/Technologies';
import { Treatments } from '@/components/marketing/Treatments';
import { TrustBar } from '@/components/marketing/TrustBar';
import { WhyChooseUs } from '@/components/marketing/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <MainNav />
      <main>
        <Hero />
        <TrustBar />
        <WhyChooseUs />
        <Treatments />
        <Technologies />
        <Hospitals />
        <Locations />
        <Doctors />
        <Teleconsult />
        <Journey />
        <PatientServices />
        <PatientStories />
        <FAQ />
        <ScheduleCTA />
      </main>
      <Footer />
    </>
  );
}
