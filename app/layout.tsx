import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gray Day Photo & Film | Wedding Photography That Feels Like A Memory",
  description:
    "Luxury documentary wedding photography and films with an editorial eye for couples who value presence over perfection.",
  keywords: [
    "luxury wedding photographer",
    "wedding photography",
    "wedding videography",
    "editorial wedding photography",
    "Gray Day Photo and Film",
  ],
  openGraph: {
    title: "Gray Day Photo & Film",
    description:
      "Documentary storytelling with an editorial eye for couples who value presence over perfection.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 1067,
        alt: "Elegant wedding couple photographed in soft light",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
