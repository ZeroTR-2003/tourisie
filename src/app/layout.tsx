import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Discover Windhoek · Virtual Tour",
    template: "%s · Windhoek Virtual Tour",
  },
  description:
    "Explore Windhoek's iconic landmarks through immersive 3D models and 360° virtual tours. Experience Namibia's capital city like never before.",
  openGraph: {
    title: "Discover Windhoek · Virtual Tour",
    description:
      "Explore Windhoek's iconic landmarks through immersive 3D models and 360° virtual tours. Experience Namibia's capital city like never before.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Windhoek · Virtual Tour",
    description:
      "Explore Windhoek's iconic landmarks through immersive 3D models and 360° virtual tours. Experience Namibia's capital city like never before.",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poiret+One&family=Sora:wght@100..800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-sand-50 text-brand-900">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
