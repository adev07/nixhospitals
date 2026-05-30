import { Ayurveda } from '@/components/marketing/Ayurveda';
import { Doctors } from '@/components/marketing/Doctors';
import { FAQ } from '@/components/marketing/FAQ';
import { Footer } from '@/components/marketing/Footer';
import { Hero } from '@/components/marketing/Hero';
import { Hospitals } from '@/components/marketing/Hospitals';
import { Journey } from '@/components/marketing/Journey';
import { MainNav } from '@/components/marketing/MainNav';
import { ScheduleCTA } from '@/components/marketing/ScheduleCTA';
import { Teleconsult } from '@/components/marketing/Teleconsult';
import { Testimonials } from '@/components/marketing/Testimonials';
import { Treatments } from '@/components/marketing/Treatments';
import { TrustBar } from '@/components/marketing/TrustBar';

export default function HomePage() {
  return (
    <>
      <MainNav />
      <main>
        <Hero />
        <TrustBar />
        <Treatments />
        <Hospitals />
        <Doctors />
        <Ayurveda />
        <Teleconsult />
        <Journey />
        <Testimonials />
        <FAQ />
        <ScheduleCTA />
      </main>
      <Footer />
    </>
  );
}
