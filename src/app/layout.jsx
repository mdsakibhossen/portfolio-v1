import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";
import Script from "next/script";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Md Sakib Hossen | Full Stack Web Developer",
  description:
    "Full stack web developer specializing in responsive, animated, and SEO-optimized web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
        suppressHydrationWarning
      >
        <LenisProvider>
          <main className="overflow-x-hidden">{children}</main>
        </LenisProvider>
        <Script
          src="https://www.wiris.net/demo/plugins/app/WIRISplugins.js?viewer=image"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
