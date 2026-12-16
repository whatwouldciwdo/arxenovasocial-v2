import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return {
    title: 'Work',
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function LegacyProjectRedirectPage() {
  permanentRedirect('/work');
}
