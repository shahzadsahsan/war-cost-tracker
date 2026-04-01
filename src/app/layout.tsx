import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "This Day in Missiles",
  description: "1 Tomahawk missile = 33,000 childhood vaccines. What America chose not to fund.",
  openGraph: {
    title: "This Day in Missiles",
    description: "1 Tomahawk missile = 33,000 childhood vaccines. What America chose not to fund.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "This Day in Missiles",
    description: "1 Tomahawk missile = 33,000 childhood vaccines.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body>{children}</body>
    </html>
  );
}
