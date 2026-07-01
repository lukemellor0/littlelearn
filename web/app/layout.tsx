import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LittleLearn 🎓 — Learn Letters & Numbers",
  description: "A fun kids learning app to learn the alphabet and numbers!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
