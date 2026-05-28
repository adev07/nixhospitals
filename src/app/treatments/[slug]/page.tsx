import { notFound } from 'next/navigation';

import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';
import { TreatmentClient } from '@/components/marketing/TreatmentClient';
import { TREATMENT } from '@/lib/data/treatments';

export const metadata = {
  title: 'Coronary Artery Bypass Graft (CABG)',
};

export default async function TreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== TREATMENT.slug) notFound();

  return (
    <>
      <MainNav />
      <main>
        <TreatmentClient />
      </main>
      <Footer />
    </>
  );
}
