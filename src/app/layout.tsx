import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'QX-220 Mini Quadcopter — 3D Assembly & Exploded-View Explorer',
  description:
    'Interactive engineering-grade 3D mini quadcopter drone visualizer with exploded view, component inspector, and step-by-step assembly guide.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased overflow-hidden">{children}</body>
    </html>
  );
}
