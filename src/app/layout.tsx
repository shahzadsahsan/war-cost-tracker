import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.missilelago.com"),
  title: "Miss-ile-Lago",
  description: "What your missiles could have bought.",
  openGraph: {
    title: "Miss-ile-Lago",
    description: "What your missiles could have bought.",
    type: "website",
    siteName: "Miss-ile-Lago",
  },
  twitter: {
    card: "summary_large_image",
    title: "Miss-ile-Lago",
    description: "What your missiles could have bought.",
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
