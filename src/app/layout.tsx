
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mambatti Technologies | Discover. Develop. Deliver.",
    template: "%s | Mambatti Technologies",
  },
  description:
    "Mambatti Technologies helps businesses transform challenges into opportunities through custom software development, AI automation, enterprise solutions and modern digital technology.",
  applicationName: "Mambatti Technologies",
  keywords: [
    "Mambatti Technologies",
    "software development company",
    "custom software development",
    "AI automation",
    "enterprise software solutions",
    "web application development",
    "digital transformation",
    "technology consulting",
  ],
  authors: [{ name: "Mambatti Technologies" }],
  creator: "Mambatti Technologies",
  publisher: "Mambatti Technologies",
  icons: {
    icon: "/images/mambatti-logo.png",
    apple: "/images/mambatti-logo.png",
  },
  openGraph: {
    type: "website",
    title: "Mambatti Technologies | Discover. Develop. Deliver.",
    description:
      "Turning business challenges into technology opportunities.",
    siteName: "Mambatti Technologies",
    images: [
      {
        url: "/images/mambatti-logo.png",
        width: 500,
        height: 500,
        alt: "Mambatti Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mambatti Technologies",
    description:
      "Discover. Develop. Deliver. Technology solutions for growing businesses.",
    images: ["/images/mambatti-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
