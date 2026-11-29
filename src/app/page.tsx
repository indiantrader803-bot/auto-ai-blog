import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Corporate3DPortal from '@/components/Corporate3DPortal';
import MotionBlogPortal from '@/components/blog/MotionBlogPortal';
import SmartMagAiHubPage from '@/app/hub/page';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const headersList = headers();
  const host = headersList.get('host') || '';

  if (host.startsWith('tools.') || host.startsWith('app.') || host.startsWith('hub.')) {
    return {
      title: 'SmartMag AI Hub | 8 Commercial Cloud AI Tools',
      description:
        'Professional AI SaaS suite: PDF Assistant, Writing Studio, Image Studio, Spreadsheet Analyst, Audio Assistant, Trading Intelligence, YouTube Automation, and Business Automation.',
      alternates: {
        canonical: 'https://tools.thesmartmag.com',
      },
    };
  }

  if (host.startsWith('blog.')) {
    return {
      title: 'The Smart Blog | AI, Technology, Trading & Future Systems',
      description:
        'In-depth technology journalism, artificial intelligence breakthroughs, trading analysis, and emerging digital innovations.',
      alternates: {
        canonical: 'https://blog.thesmartmag.com',
      },
    };
  }

  return {
    title: 'The Smart Mag | Autonomous Media, Commerce & Trading Ecosystem',
    description:
      'The Smart Mag is an autonomous digital ecosystem spanning quantitative perpetual trading, enterprise AI B2B systems, technology journalism, curated dropshipping, and global travel bookings.',
    alternates: {
      canonical: 'https://thesmartmag.com',
    },
  };
}

export default async function HomePage() {
  const headersList = headers();
  const host = headersList.get('host') || '';

  // If accessed via tools.thesmartmag.com or app.thesmartmag.com, render SmartMag AI Hub immediately
  if (host.startsWith('tools.') || host.startsWith('app.') || host.startsWith('hub.')) {
    return <SmartMagAiHubPage />;
  }

  // If accessed directly via blog.thesmartmag.com, render the dedicated MotionSites Blog Portal immediately
  if (host.startsWith('blog.')) {
    return <MotionBlogPortal />;
  }

  // Otherwise on thesmartmag.com, render the MotionSites 3D Interactive Corporate Portal
  return <Corporate3DPortal />;
}
