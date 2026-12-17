import { NotFound } from '@/src/components/NotFound/NotFound';
import type { Metadata } from 'next';

// The root layout adds the header, the footer and <main>.
export const metadata: Metadata = {
  title: 'Page not found | The BrightByte',
  description: 'This address does not exist on thebrightbyte.com.',
  alternates: { canonical: null },
};

export default function NotFoundPage() {
  return <NotFound />;
}
