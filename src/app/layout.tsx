import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource/noto-sans-ethiopic/ethiopic-700.css";
import "./globals.css";
import { RegisterSW } from "@/components/register-sw";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "Ahun", template: "%s · Ahun" },
  description: "Your own news reader. Pick topics, get one short daily feed with duplicate coverage merged.",
  applicationName: "Ahun",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Ahun", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1022" },
  ],
};

// Sets the saved theme before the first paint so there is no flash.
const THEME_SCRIPT = `try{var t=localStorage.getItem('ahun-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
