import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/app/StoreProvider';
import { AppLayout } from '@/components/app/AppLayout';

export const metadata: Metadata = {
  title: 'ProjectMatch | AI Team Intelligence Platform',
  description:
    'Discover teammates, build balanced squads, and launch projects with AI-powered team intelligence.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'ProjectMatch | AI Team Intelligence Platform',
    description:
      'Discover teammates, build balanced squads, and launch projects with AI-powered team intelligence.',
    siteName: 'ProjectMatch',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProjectMatch | AI Team Intelligence Platform',
    description:
      'Discover teammates, build balanced squads, and launch projects with AI-powered team intelligence.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased min-h-screen">
        <StoreProvider>
          <AppLayout>{children}</AppLayout>
        </StoreProvider>
      </body>
    </html>
  );
}
