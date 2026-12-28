import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="text-center px-4">
          <span className="text-6xl block mb-4">🐾</span>
          <h1 className="text-4xl font-bold text-gray-900">Page Not Found</h1>
          <p className="text-gray-500 mt-3 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary">
              Go Home
            </Link>
            <Link href="/memorials" className="btn-secondary">
              Browse Memorials
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
