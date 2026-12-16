import { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import RouteTransitionProvider from '@/components/transition/route-transition';
import './globals.css';

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mattpeniket.com'),
  title: 'Matt Peniket',
  description: 'Matt Peniket – Software / Platform Engineer (AI), London',
};

export const viewport: Viewport = {
  themeColor: '#002fa7',
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <ThemeProvider theme={theme}>
          <Analytics />
          <SpeedInsights />
          <CssBaseline />
          <RouteTransitionProvider>{children}</RouteTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
