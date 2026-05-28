import type { Metadata } from "next";
import { PageViewTracker } from "@bil/launchpad/analytics/page-view-tracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIL app",
  description: "A Bible Innovation Lab mini-product.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
