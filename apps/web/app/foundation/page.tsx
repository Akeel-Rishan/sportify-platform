import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isDevelopment } from '../../src/config/env';

export const metadata: Metadata = { title: 'SPORTIFY — Component Gallery' };

export default async function GalleryPage() {
  if (!isDevelopment) notFound();
  const { FoundationGallery } = await import('../../src/components/foundation/gallery');
  return <FoundationGallery />;
}
