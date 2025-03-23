import { Metadata } from 'next';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme';
import { Analytics } from "@vercel/analytics/react"
import MouseTrail from '../components/MouseTrail';

export const metadata: Metadata = {
  title: 'Matt Peniket',
  description: 'Personal website',
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <Analytics />
          <CssBaseline />
          <MouseTrail primaryColor={theme.palette.primary.main} secondaryColor="#ffffff" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}