import './globals.css';

export const metadata = {
  title: '3D Studio Configurator',
  description: 'Interactive multi-product 3D configurator built with Next.js and React Three Fiber',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 text-slate-900 dark:from-neutral-950 dark:via-neutral-900 dark:to-slate-900 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
