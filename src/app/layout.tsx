import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Health Tech-A-Thon 2026 | VIT Chennai", template: "%s | Health Tech-A-Thon 2026" },
  description: "A 24-hour hackathon at VIT Chennai. Connecting devices, empowering healthcare.",
  applicationName: "Health Tech-A-Thon 2026",
};

export const viewport: Viewport = {
  themeColor: "#020b18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Toaster theme="dark" position="top-right" richColors closeButton /></body></html>;
}
