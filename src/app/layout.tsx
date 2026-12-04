import type { Metadata, Viewport } from "next";
import { fontVariables } from "@lib/fonts";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_URL } from "@lib/site";
import "./globals.css";

export const metadata: Metadata = {
  // Turns relative URLs (canonical links, share images) into full ones
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Horror Movies, Where to Watch & Random Picks`,
    // Each page sets its own title, e.g. "The Shining (1980) | Nicks House of Horrors"
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  // Plain files in public/assets/icons (served from S3), not icon.svg & co. in src/app: Next gives
  // those addresses a "?hash" and then adds "?dpl=<commit>" with a second "?", which the server
  // rejects (400, no favicon). /favicon.ico itself is rewritten to the same file in next.config.ts
  icons: {
    icon: [
      { url: "/assets/icons/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/assets/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/assets/icons/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Always dark: tints the phone's status bar / browser bar black, and tells the
// browser not to switch anything to light mode
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
