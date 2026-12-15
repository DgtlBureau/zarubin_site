import { ThankYou } from '@/src/components/Services/ThankYou';
import { Seo } from '@/src/utils/Seo/Seo';

export async function generateMetadata() {
  return {
    ...Seo({
      title: 'Thank You | The BrightByte',
      description: 'We have received your request and will contact you.',
      canonicalPath: 'thank-you',
      ogUrlPath: 'thank-you',
    }),
    robots: { index: false, follow: false },
  };
}

export default function ThankYouPage() {
  return <ThankYou />;
}
