import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/app/StoreProvider';
import { ThemeProvider } from '@/components/app/ThemeProvider';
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

const themeInitScript = `(function(){try{var t=localStorage.getItem('pm_theme');if(t!=='light'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground antialiased min-h-screen">
        <StoreProvider>
          <ThemeProvider>
            <AppLayout>{children}</AppLayout>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
