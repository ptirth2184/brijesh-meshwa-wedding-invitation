import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brijesh & Meshwa — Wedding Invitation | 30 December 2027",
  description:
    "Together with their families, Brijesh Patel & Meshwa Dalal invite you to celebrate their wedding on Thursday, 30th December 2027. View details and RSVP online.",
  openGraph: {
    title: "Brijesh Patel & Meshwa Dalal — 30th December 2027",
    description:
      "You are warmly invited to celebrate the royal wedding of Brijesh & Meshwa. Tap to open the invitation and RSVP.",
    type: "website",
    images: [
      {
        url: "/images/hero-sunset.jpg",
        width: 1408,
        height: 768,
        alt: "Brijesh Patel and Meshwa Dalal Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brijesh Patel & Meshwa Dalal — 30th December 2027",
    description:
      "With the blessings of our families, join us on Thursday, 30th December 2027. RSVP online.",
    images: ["/images/hero-sunset.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Noto+Serif+Devanagari:wght@400;500;600&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
