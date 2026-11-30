import './globals.css';

export const metadata = {
  title: 'Giovanni Glenn de Leon — Website Support Developer',
  description: 'Resume: Giovanni Glenn de Leon, website support developer, WordPress, Shopify, SEO, site launches.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/resume-nextjs/fonts/fonts.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
