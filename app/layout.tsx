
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
    default: "Kavindi | Graphic Designer & Digital Creator",
    template: "%s | Kavindi",
  },

  description:
    "I'm Kavindi — a Graphic Designer and Digital Content Creator passionate about transforming ideas into eye-catching visuals, creative stories, and meaningful digital experiences.",

  keywords: [
    "Kavindi",
    "Graphic Designer",
    "Digital Content Creator",
    "Visual Designer",
    "Creative Designer",
    "Social Media Designer",
    "Brand Design",
    "Digital Creator",
    "Portfolio",
  ],

  authors: [{ name: "Kavindi Jayaweera" }],
  creator: "Kavindi Jayaweera",

  metadataBase: new URL("https://portfolio000-k.vercel.app"),

  openGraph: {
    title: "Kavindi | Graphic Designer & Digital Creator",
    description:
      "I create. I design. I tell stories through visuals. Explore my creative world.",
    url: "/",
    siteName: "Kavindi Jayaweera",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kavindi - Graphic Designer & Digital Content Creator",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Kavindi | Graphic Designer & Digital Creator",
    description:
      "Creative visuals, meaningful stories, and ideas that leave a mark.",
    images: ["/Og.png"],
  },
};
