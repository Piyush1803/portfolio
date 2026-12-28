import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { LogConsole } from "@/components/session/log-console";
import { MotionProvider } from "@/components/session/motion-provider";
import { Navbar } from "@/components/session/navbar";
import { SmoothScroll } from "@/components/session/smooth-scroll";
import { Announcer } from "@/components/ui/announcer";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  preload: false,
});

const title = `${profile.name} | ${profile.headline}`;
const description = `${profile.jobTitle} in ${profile.location}. ${profile.experience} building REST APIs, real-time systems, GenAI features and EV-charging integrations. ${profile.availability}, open to remote.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#181c1b",
};

/** Applies the saved theme before the first paint and marks scripts as available. */
const setup = `(()=>{const r=document.documentElement;r.classList.add("js");try{if(localStorage.getItem("theme")==="light")r.dataset.theme="light"}catch{}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${jetbrains.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: setup }} />
        {/* React sends the lower sections hidden and reveals them by script.
            Tailwind hides [hidden] with !important in its base layer, and only
            an earlier layer can override that. */}
        <noscript>
          <style>{`@layer theme { [hidden][id^="S:"] { display: block !important; } }`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="button button-charge fixed top-2 left-2 z-70 -translate-y-20 focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          {children}
          <LogConsole />
        </MotionProvider>
        <SmoothScroll />
        <Announcer />
      </body>
    </html>
  );
}
