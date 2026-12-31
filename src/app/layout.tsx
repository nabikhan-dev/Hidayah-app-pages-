import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond, Amiri } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { withBasePath } from "@/lib/basePath";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B4F3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    (
      process.env.NEXT_PUBLIC_SITE_URL ??
      "https://nabikhan-dev.github.io/Hidayah-app-pages-"
    ).replace(/\/?$/, "/")
  ),
  title: {
    default: "Hidayah Pro — Your Daily Islamic Companion",
    template: "%s | Hidayah Pro",
  },
  description:
    "Prayer times, Qibla, Quran, Duas and step-by-step guides for Wudu and Salah, in English, Urdu, Arabic and Pashto — in one calm, free app.",
  authors: [{ name: "Stratix Solutions" }],
  creator: "Stratix Solutions",
  icons: {
    icon: withBasePath("/images/hidayah-mark.png"),
    apple: withBasePath("/images/hidayah-mark.png"),
  },
  openGraph: {
    type: "website",
    title: "Hidayah Pro — Your Daily Islamic Companion",
    description:
      "Never miss a prayer. Prayer times, Qibla compass, Tasbih, Quran, Duas and step-by-step guides in one calm app.",
    images: [
      {
        url: "./images/og-hero.png",
        width: 1708,
        height: 1499,
        alt: "Hidayah Pro Islamic companion app preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hidayah Pro — Your Daily Islamic Companion",
    description:
      "Prayer times, Qibla, Quran, Duas and step-by-step guides for Wudu and Salah in one calm app.",
    images: ["./images/og-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${cormorant.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-[#F8F3E8] text-[#0D4A36] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
