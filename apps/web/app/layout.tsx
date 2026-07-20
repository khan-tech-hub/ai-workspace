import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Workspace',
  description: 'Engineering platform foundation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
