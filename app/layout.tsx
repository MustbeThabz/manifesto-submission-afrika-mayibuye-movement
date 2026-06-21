import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afrika Mayibuye Movement | Manifesto Submission",
  description: "Community manifesto submission form for Afrika Mayibuye Movement",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
