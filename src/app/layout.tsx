import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://mambatti-technologies.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Mambatti Technologies | Custom Software Development Company",
    template: "%s | Mambatti Technologies",
  },

  description:
    "Mambatti Technologies delivers custom software development, web and mobile applications, SaaS platforms, AI-powered software and business automation for businesses in India and worldwide.",

  applicationName: "Mambatti Technologies",

  keywords: [
    "Mambatti Technologies",
    "Software Development Company India",
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "SaaS Development",
    "AI Software Development",
    "Business Process Automation",
    "Enterprise Software Development",
    "Software Development Services",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Mambatti Technologies | Discover. Develop. Deliver.",
    description:
      "Turning business challenges into technology opportunities through custom software, web applications, SaaS and AI-powered solutions.",
    url: SITE_URL,
    siteName: "Mambatti Technologies",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Mambatti Technologies",
    description:
      "Custom software development, SaaS, AI-powered software and digital solutions.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mambatti Technologies",
  url: SITE_URL,
  email: "mambatti.info@gmail.com",
  telephone: "+918248941687",
  description:
    "Software development company providing custom software, web applications, mobile applications, SaaS, AI-powered software and business automation.",
  slogan: "Discover. Develop. Deliver.",
  areaServed: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Place",
      name: "Worldwide",
    },
  ],
  knowsAbout: [
    "Custom Software Development",
    "Web Development",
    "Mobile Application Development",
    "SaaS Development",
    "Artificial Intelligence Software",
    "Business Automation",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+918248941687",
    email: "mambatti.info@gmail.com",
    contactType: "Business enquiries",
    availableLanguage: ["English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
