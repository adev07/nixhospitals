import { Footer } from '@/components/marketing/Footer';
import { HospitalListingClient } from '@/components/marketing/HospitalListingClient';
import { MainNav } from '@/components/marketing/MainNav';

export const metadata = {
  title: 'Partner Hospitals',
  description:
    'JCI and NABH-accredited hospitals across India, trusted by 80,000+ international patients.',
};

export default function HospitalsPage() {
  return (
    <>
      <MainNav />
      <main>
        <HospitalListingClient />
      </main>
      <Footer />
    </>
  );
}
