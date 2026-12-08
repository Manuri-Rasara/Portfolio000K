
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/Cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: {
    default: "Kavindi | Creative Designer",
    template: "%s | Kavindi",
  },
  description:
    "I'm Kavindi — UI/UX Designer, Graphic Designer and Frontend Developer. I turn creative ideas into meaningful digital experiences.",
  keywords: [
    "Kavindi",
    "UI UX Designer",
    "Graphic Designer",
    "Frontend Developer",
    "Portfolio",
  ],
  authors: [{ name: "Kavindi" }],
  creator: "Kavindi",
  metadataBase: new URL("https://portfolio000-k.vercel.app/"),
  openGraph: {
    title: "Kavindi | Creative Designer",
    description: "I design. I build. I make ideas move.",
    url: "/",
    siteName: "Kavindi Jayaweera",
    type: "website",
  },
};