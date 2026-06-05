import type { Metadata } from "next";
import { PageViewTracker } from "@bil/launchpad/analytics/page-view-tracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scripture Software",
  description: "Christian developers creating Bible minigames and apps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#1a0e0a] text-[#e8dbc3] antialiased">
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
