import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingCost — Calculate the Real Cost of Every Meeting",
  description: "Track meeting duration and attendee salaries to see the true cost of meetings in real-time. Stop wasting money on unnecessary meetings."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2631c4c1-4c58-4934-b8e1-f192293d57a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
