import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "New Revelation Assembly | A Place of Grace, Faith, and Renewal",
    template: "%s | New Revelation Assembly",
  },
  description:
    "Join our vibrant worship community. Discover sermons, ministries, live service broadcasts, and opportunities to connect and grow in faith.",
  keywords: [
    "church",
    "worship",
    "sermons",
    "livestream",
    "prayer",
    "Christian fellowship",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#090A0F] text-[#F1F5F9] antialiased selection:bg-[#D4AF37] selection:text-black">
        {children}
      </body>
    </html>
  );
}
