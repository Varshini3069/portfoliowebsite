import type { Metadata, Viewport } from "next";
import { Inter, Fira_Code } from "next/font/google";
import { PROFILE } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#0B1120",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${PROFILE.fullName} — ${PROFILE.title} | Portfolio`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Portfolio of Varshini Sridhar, a Software Engineer and Computer Science Engineering graduate (8.89 CGPA) experienced in Java, Python, React.js, Django, Spring Boot, REST APIs, and AI-powered applications.",
  keywords: [
    "Varshini Sridhar",
    "Software Engineer",
    "Java Developer",
    "Python Developer",
    "Full-Stack Developer",
    "React.js",
    "Django",
    "Spring Boot",
    "REST API",
    "Chennai",
    "Hindustan Institute of Technology and Science",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.linkedinUrl }],
  creator: PROFILE.fullName,
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${PROFILE.fullName} — ${PROFILE.title}`,
    description:
      "Software Engineer specializing in Java, Python, full-stack web development, REST API integration, and AI-powered applications.",
    siteName: `${PROFILE.fullName} Portfolio`,
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [
      {
        url: PROFILE.profileImage,
        width: 719,
        height: 940,
        alt: PROFILE.profileImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — ${PROFILE.title}`,
    description:
      "Computer Science Engineering graduate (8.89 CGPA) building full-stack, Java, Python, and AI-powered software solutions.",
    images: [PROFILE.profileImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    jobTitle: PROFILE.title,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Hindustan Institute of Technology and Science",
    },
    sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl, PROFILE.leetcodeUrl],
    ...(siteUrl ? { url: siteUrl, image: `${siteUrl}${PROFILE.profileImage}` } : {}),
    knowsAbout: [
      "Software Engineering",
      "Java",
      "Python",
      "JavaScript",
      "React.js",
      "Django",
      "Spring Boot",
      "REST APIs",
      "SQL",
      "Natural Language Processing",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${firaCode.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0B1120] font-sans text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
