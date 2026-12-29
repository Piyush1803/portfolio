import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import { MotionProvider } from "@/components/session/motion-provider";
import { Announcer } from "@/components/ui/announcer";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const title = `${profile.name} | ${profile.headline}`;
const description = `${profile.jobTitle} in ${profile.location}. ${profile.experience} building REST APIs, real-time systems, data pipelines and GenAI features. ${profile.availability}, open to remote.`;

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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111816" },
    { media: "(prefers-color-scheme: light)", color: "#eef1ec" },
  ],
};

/** Applies the saved theme before the first paint. */
const setup = `(()=>{try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${newsreader.variable} bg-background antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: setup }} />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="button button-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Announcer />
      </body>
    </html>
  );
}
