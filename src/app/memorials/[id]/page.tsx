import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MemorialDetail from '@/components/MemorialDetail';
import { getPetById } from '@/lib/data';

interface PageProps {
  params: { id: string };
}

export default function MemorialPage({ params }: PageProps) {
  const pet = getPetById(params.id);

  if (!pet) {
    notFound();
  }

  return (
    <>
      <Header />
      <MemorialDetail pet={pet!} />
      <Footer />
    </>
  );
}
