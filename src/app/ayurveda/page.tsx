import { AyurvedaClient } from '@/components/marketing/AyurvedaClient';
import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';

export const metadata = {
  title: 'Ayurveda & Wellness',
  description:
    'Government-certified Ayurvedic programmes in Kerala — Panchakarma, Shirodhara, Rasayana and more, combining 5,000-year-old healing traditions with clinical rigour.',
};

export default function AyurvedaPage() {
  return (
    <>
      <MainNav />
      <main>
        <AyurvedaClient />
      </main>
      <Footer />
    </>
  );
}
