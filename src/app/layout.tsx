import Footer from '@/common/components/shared/footer';
import Header from '@/common/components/shared/header';
import { cn } from '@/common/lib/utils';
import ActiveSectionContextProvider from '@/common/stores/active-section';
import '@/common/styles/globals.css';
import { ModeToggle } from '@/common/theme/mode-toggler';
import { ThemeProvider } from '@/common/theme/theme-provider';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Ha Thu TRAN | Portfolio',
  description:
    'Check out modern and stylish portfolio of an experienced Web Developer Ha Thu TRAN! Built using TypeScript, Next.js 14, Framer Motion and Tailwind CSS.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={cn('relative flex items-center justify-center font-mono')}
      >
        <div className="flex min-h-screen w-full flex-col font-jetbrains">
          <ActiveSectionContextProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <Header />
              {children}
              <Footer />
              <div className="fixed left-1 right-auto top-9 z-[99] sm:bottom-6 sm:left-6 sm:top-auto">
                <ModeToggle />
              </div>
              <Toaster position="top-right" />
            </ThemeProvider>
          </ActiveSectionContextProvider>
        </div>
      </body>
    </html>
  );
}
