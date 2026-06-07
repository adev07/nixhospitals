import { DoctorsListingClient } from '@/components/marketing/DoctorsListingClient';
import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';

export const metadata = {
  title: 'Top Doctors & Specialists',
  description:
    'Browse internationally trained specialists across cardiac, oncology, orthopaedics, IVF, and more.',
};

export default function DoctorsPage() {
  return (
    <>
      <MainNav />
      <main>
        <DoctorsListingClient />
      </main>
      <Footer />
    </>
  );
}
