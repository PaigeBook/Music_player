import type { Metadata } from 'next';
import './globals.css';
import { Sidebar, AudioPlayer } from '@/app/components';

export const metadata: Metadata = {
  title: 'Cerulean Player - Music Streaming',
  description: 'Production-ready Spotify-style music streaming web app',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cerulean-dark text-white overflow-hidden">
        <div className="flex h-screen">
          {/* Sidebar */}
          <Sidebar />

          {/* Main content */}
          <main className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto pb-player-height">
              {children}
            </div>

            {/* Audio Player */}
            <AudioPlayer />
          </main>
        </div>
      </body>
    </html>
  );
}
