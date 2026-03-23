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
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-bg text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
