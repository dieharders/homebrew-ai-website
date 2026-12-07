import cardWide from "public/social-card-wide.png";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { comic_mono, lilita_one } from "fonts/fonts";
import "@/global/global.css";

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  // The header's foam, so mobile browser chrome continues the top bar.
  themeColor: "#eadcfd",
};

export const metadata: Metadata = {
  title: "OpenBrew.ai — Creative tools for personal agents",
  // Leads with the app names so the suite is what surfaces in search results,
  // and stays under ~160 chars so Google doesn't truncate it.
  description:
    "Agent-native creative apps: MotionBuff turns files into video, FileBuff automates your workspace, plus PaperBuff and ScreenBuff.",
  applicationName: "OpenBrew.ai",
  metadataBase: new URL(`https://www.openbrew.ai`),
  alternates: {
    // Relative so each route self-references instead of every page pointing
    // at the homepage. Resolved against `metadataBase` + the current path.
    canonical: "./",
  },
  // Brand terms for the app suite so the homepage ties each app name back to openbrew.ai
  keywords: [
    "desktop-app",
    "ai",
    "inference-engine",
    "OpenBrew",
    "Obrew",
    "FileBuff",
    "MotionBuff",
    "PaperBuff",
    "ScreenBuff",
    "ai video generator",
    "ai document search",
    "screen recording",
  ],
  // `summary_large_image` so the wide card renders at full width — `summary`
  // was cropping it into a small square thumbnail.
  twitter: { card: "summary_large_image", images: [{ url: cardWide.src }] },
  openGraph: {
    title: "OpenBrew.ai — Creative tools for personal agents",
    description:
      "Agent-native creative apps: MotionBuff turns files into video, FileBuff automates your workspace, PaperBuff and ScreenBuff.",
    url: "https://www.openbrew.ai",
    siteName: "OpenBrew.ai",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: cardWide.src,
        // Source: extras/social-card.html (re-render instructions inside).
        alt: "OpenBrew.ai: the creative platform for agents. The mug mascot surrounded by the MotionBuff, FileBuff, PaperBuff and ScreenBuff app icons.",
        width: cardWide.width,
        height: cardWide.height,
      },
    ],
  },
};

const isProduction =
  process.env.NODE_ENV === "production" &&
  (process.env.VERCEL_ENV ?? "production") === "production";

export default function RootLayout({
  // `children` will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // This makes the font available globally via its' css var
    // `data-scroll-behavior` tells Next the `scroll-behavior: smooth` in
    // global.css is intentional, so it suppresses the animation on cross-page
    // navigations while same-page `#anchor` jumps stay smooth.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${comic_mono.variable} ${lilita_one.variable}`}
    >
      <body>
        {children}
        {/* Cloudflare Web Analytics, in production only: not under `next dev`, and not in a
            Vercel preview deployment, so local and preview visits stay out of the numbers. */}
        {isProduction && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "ea419875ecf84d3b987b73a7ff7dccbf"}'
            strategy="afterInteractive"
          />
        )}
        {/* End Cloudflare Web Analytics */}
      </body>
    </html>
  );
}
