import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Better teamwork by design',
  description: 'Inspired by Atlassian Design',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
