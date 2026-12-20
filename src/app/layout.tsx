import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://brijesh-meshwa-wedding-invitation-x.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Brijesh & Meshva — Wedding Invitation | 30 December 2027",
  description:
    "Together with their families, Brijesh Patel & Meshva Dalal invite you to celebrate their wedding on Thursday, 30th December 2027 in Gujarat, India. Tap to open the invitation and RSVP.",
  openGraph: {
    url: SITE_URL,
    siteName: "Brijesh & Meshva Wedding",
    title: "Brijesh Patel & Meshva Dalal — 30 December 2027",
    description:
      "Together with their families, we invite you to celebrate our wedding in Gujarat, India. Tap to open the royal invitation & RSVP.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-invite.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Brijesh Patel and Meshva Dalal Wedding Invitation — 30 December 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brijesh Patel & Meshva Dalal — 30 December 2027",
    description:
      "Together with their families, join us on Thursday, 30th December 2027 in Gujarat, India. Tap to RSVP.",
    images: ["/images/og-invite.jpg"],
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
