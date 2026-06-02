import type { Metadata } from "next";
import { PageViewTracker } from "@bil/launchpad/analytics/page-view-tracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minigames.bible",
  description: "Christian developers creating Bible minigames and apps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#271212] text-[#e8dbc3] antialiased">
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
