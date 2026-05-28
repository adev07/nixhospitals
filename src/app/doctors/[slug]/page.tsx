import { notFound } from 'next/navigation';

import { DoctorClient } from '@/components/marketing/DoctorClient';
import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';
import { DOCTORS, getDoctor } from '@/lib/data/doctors';

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  return {
    title: doctor ? doctor.name : 'Doctor not found',
    description: doctor
      ? `${doctor.designation} at ${doctor.hospital}. ${doctor.exp} years of experience in ${doctor.specialty}.`
      : undefined,
  };
}

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  return (
    <>
      <MainNav />
      <main>
        <DoctorClient doctor={doctor} />
      </main>
      <Footer />
    </>
  );
}
