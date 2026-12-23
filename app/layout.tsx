import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import "./globals.css";

const display = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "KARW Studio | Interior and architecture design, Bengaluru",
  description:
    "KARW, pronounced carve, is a Bengaluru interior and architecture studio for turnkey interiors, space planning, facades and landscaping.",
  // Sample only: remove this line when the site goes live on karwstudio.com.
  robots: { index: false, follow: false },
};

// Turns the motion layer on before first paint. If scripts fail to load, the page falls back to its still layout.
const motionGate = `(function(d){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var c=d.documentElement.classList;c.add("anim");location.hash&&c.add("direct");setTimeout(function(){c.contains("booted")||c.remove("anim")},7000)})(document)`;

export const viewport: Viewport = { themeColor: "#c9aa90", minimumScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
