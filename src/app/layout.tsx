import { Geist } from "next/font/google"; // Font Sans Serif modern
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Gunakan class dari font geist di sini */}
      <body className={geist.className}>{children}</body>
    </html>
  );
}
