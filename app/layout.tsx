import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HAIP Interactive Prototype | CSE12B',
  description: 'High-fidelity AI-assisted web prototype built for CSE12B at TU Delft.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="bg-sky-500 text-slate-950 font-black px-2.5 py-1 rounded text-sm tracking-wider">HAIP</span>
            <h1 className="text-sm font-semibold text-slate-200">CSE12B Group Project Prototype</h1>
          </div>
          <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            WCAG 2.1 AA Compliant
          </span>
        </header>
        {children}
      </body>
    </html>
  );
}
