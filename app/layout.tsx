import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StickyButton from "@/components/StickyButton";
import Schema from "@/components/Schema";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Leo Car Service | Expert Car Care in Hyderabad",
    template: "%s | Leo Car Service",
  },
  description: "Professional car repair and maintenance services in LB Nagar, Hyderabad. 24/7 emergency support, certified mechanics, and genuine spare parts. Best car service center near you.",
  keywords: ["car service", "car repair", "mechanic", "LB Nagar", "Hyderabad", "car maintenance", "oil change", "brake repair", "car wash", "engine repair", "Leo Car Service"],
  authors: [{ name: "Leo Car Service" }],
  creator: "Leo Car Service",
  publisher: "Leo Car Service",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Leo Car Service | Expert Car Care in Hyderabad",
    description: "Professional car repair and maintenance services in LB Nagar, Hyderabad. 24/7 emergency support and certified mechanics.",
    url: "https://leocarservices.com",
    siteName: "Leo Car Service",
    images: [
      {
        url: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070",
        width: 1200,
        height: 630,
        alt: "Leo Car Service Workshop",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leo Car Service | Expert Car Care",
    description: "Professional car repair and maintenance services in Hyderabad.",
    images: ["https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://leocarservices.com",
  },
  verification: {
    google: "O4h9GLdVuAH1fLQ9lFJrP1P3YJd-EJGbhEeUhJkRGpk",
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.345111;78.563889",
    "ICBM": "17.345111, 78.563889",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <StickyButton />
        <Schema />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "uy14zl9klz");
          `}
        </Script>
      </body>
    </html>
  );
}
