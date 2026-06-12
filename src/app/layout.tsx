import type { Metadata } from "next";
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
  title: "Akarsh Rajput | Full-Stack & AI Engineer Resume",
  description: "Portfolio and resume of Akarsh Rajput, a Full-Stack & AI Engineer specializing in Next.js, React, Node.js, FastAPI, LLMs, and RAG pipelines. View experience, projects, and contact details.",
  keywords: [
    "Akarsh Rajput",
    "Full-Stack Engineer",
    "AI Engineer",
    "Next.js",
    "React",
    "Node.js",
    "FastAPI",
    "Python",
    "RAG",
    "LLM",
    "Resume",
    "Developer Portfolio"
  ],
  authors: [{ name: "Akarsh Rajput", url: "https://github.com/akarshrajput" }],
  creator: "Akarsh Rajput",
  openGraph: {
    type: "profile",
    firstName: "Akarsh",
    lastName: "Rajput",
    username: "akarshrajput",
    gender: "male",
    title: "Akarsh Rajput | Full-Stack & AI Engineer Resume",
    description: "Portfolio and resume of Akarsh Rajput, a Full-Stack & AI Engineer specializing in Next.js, React, Node.js, FastAPI, LLMs, and RAG pipelines.",
    emails: ["akarshrajput.01@gmail.com"],
    phoneNumbers: ["+91-6395714331"],
  },
  twitter: {
    card: "summary",
    title: "Akarsh Rajput | Full-Stack & AI Engineer Resume",
    description: "Portfolio and resume of Akarsh Rajput, a Full-Stack & AI Engineer specializing in Next.js, React, Node.js, FastAPI, LLMs, and RAG pipelines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
