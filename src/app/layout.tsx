import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vanshika Rathod | Java Backend Engineer",
  description:
    "Java backend engineer building Spring Boot microservices for real-time fraud and collections at global banks. Open to new roles - drop me an email.",
  openGraph: {
    title: "Vanshika Rathod | Java Backend Engineer",
    description:
      "Spring Boot microservices, Kafka, Redis and AWS for real-time fraud decisioning. Open to new roles.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
