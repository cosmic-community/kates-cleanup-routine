import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import CosmicBadge from '@/components/CosmicBadge';

export const metadata: Metadata = {
  title: "Kate's Cleanup Routine ✨",
  description: 'A fun website to help kids clean and maintain their room on a daily basis!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="font-sans antialiased min-h-screen">
        <Header />
        <main className="min-h-[calc(100vh-80px)]">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-purple-100 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center">
            <p className="text-gray-500 text-sm">
              Made with 💜 to help kids keep their rooms sparkly clean ✨
            </p>
            <p className="text-gray-400 text-xs mt-2">
              Powered by{' '}
              <a
                href="https://www.cosmicjs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-purple hover:underline"
              >
                Cosmic
              </a>
            </p>
          </div>
        </footer>

        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  );
}