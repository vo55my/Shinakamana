// import { headers } from "next/headers";
// import Script from "next/script";
import { Geologica, Bungee } from "next/font/google";
import "@/styles/globals.css";
import ToastProvider from "@/components/common/ToastProvider";

export const dynamic = "force-dynamic";

const geologica = Geologica({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geologica",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const bungee = Bungee({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bungee",
  weight: "400",
});

export const metadata = {
  title: "Shinakamana - Temukan Anime Favoritmu",
  description:
    "Temukan anime favoritmu dan nikmati rekomendasi terbaik dari kami!",
  icon: "/favicon.ico",
};

export default function RootLayout({ children }) {
  // const nonce = headers().get("x-nonce") || "";

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geologica.variable} ${bungee.variable}`}
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="Shinakamana" />
        <meta name="description" content={metadata.description} />
      </head>
      <body
        className={`${geologica.className} bg-[#202040] text-white antialiased`}
      >
        {children}
        <ToastProvider />
        {/* <Script nonce={nonce}>{`console.log("Hello security!")`}</Script> */}
      </body>
    </html>
  );
}
