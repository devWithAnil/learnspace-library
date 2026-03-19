import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Best Library in Khairthal | LearnSpace Library",
  description:
    "LearnSpace Library – the best study library in Khairthal, Alwar, Rajasthan. AC reading room, high-speed WiFi, individual desks. Study library in Khairthal, reading room near me. Join today!",
  keywords: [
    "study library in Khairthal",
    "reading room near me",
    "best library in Khairthal",
    "library in Alwar",
    "AC study room Khairthal",
    "LearnSpace Library",
    "exam preparation library Rajasthan",
  ],
  openGraph: {
    title: "Best Library in Khairthal | LearnSpace Library",
    description:
      "शांत, AC Study Space for Focused Learning. Best study library in Khairthal, Alwar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
