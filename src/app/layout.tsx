import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlumniNexus — Smart Alumni Networking & Engagement Platform",
  description:
    "Connect, mentor, and grow with your alumni network. AlumniNexus is the all-in-one platform for alumni engagement, mentoring, events, jobs, and fundraising.",
  keywords: "alumni network, mentoring, college alumni, alumni engagement, IIT alumni",
  openGraph: {
    title: "AlumniNexus",
    description: "The smart alumni networking platform",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
