import type { Metadata } from 'next';
import Corporate3DPortal from '@/components/Corporate3DPortal';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'The Smart Mag | Autonomous Media, Commerce & Trading Ecosystem',
  description:
    'The Smart Mag is an autonomous digital ecosystem spanning quantitative perpetual trading, enterprise AI B2B systems, technology journalism, curated dropshipping, and global travel bookings.',
  alternates: {
    canonical: 'https://thesmartmag.com',
  },
};

export default function HomePage() {
  return <Corporate3DPortal />;
}
