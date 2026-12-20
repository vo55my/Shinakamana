import { headers } from "next/headers";
import { Geologica, Bungee } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/components/common/ToastProvider";

export const dynamic = "force-dynamic";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Shinakamana",
  url: "https://shinakamana.vercel.app/",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://shinakamana.vercel.app/search/result?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const geologica = Geologica({
  subsets: ["latin"],
  variable: "--font-geologica",
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const bungee = Bungee({
  subsets: ["latin"],
  variable: "--font-bungee",
  display: "swap",
  weight: "400",
});

export default async function RootLayout({ children }) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  const jsonLdContent = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <html lang="en" suppressHydrationWarning className={bungee.variable}>
      <head>
        <meta name="apple-mobile-web-app-title" content="Shinakamana" />
        <script
          id="website-json-ld"
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: jsonLdContent }}
        />
      </head>
      <body className={`${geologica.className} antialiased`}>
        {children}
        <ToastProvider />
        {/* <Script nonce={nonce}>{`console.log("Hello security!")`}</Script> */}
      </body>
    </html>
  );
}
