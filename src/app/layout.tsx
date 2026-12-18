import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { clinic } from "@/data/clinic";
import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tira Clinic | Skin, Hair, Dental & Aesthetic Care in Panchkula",
    template: "%s | Tira Clinic Panchkula",
  },
  description:
    "Tira Clinic by Dr. Ritu Sangwan in Sector 4, Panchkula — multi-specialty skin, hair, dental, and aesthetic care. Book a consultation.",
  metadataBase: new URL("https://tiraclinic.local"),
  openGraph: {
    title: "Tira Clinic Panchkula",
    description: clinic.tagline,
    type: "website",
    locale: "en_IN",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: clinic.fullName,
  description: clinic.tagline,
  url: "https://tiraclinic.local",
  telephone: clinic.phones[0].e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.line1,
    addressLocality: "Panchkula",
    addressRegion: "Haryana",
    postalCode: "134112",
    addressCountry: "IN",
  },
  openingHoursSpecification: clinic.hours.flatMap((block) =>
    block.days.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: block.open,
      closes: block.close,
    })),
  ),
  sameAs: [clinic.instagram.url],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
