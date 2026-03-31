import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { AppShell } from "@/components/app-shell";
import { AppHeader } from "@/components/header";
import { SiteFooter } from "@/components/site-ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bilim Portal",
  description: "Responsive we ulanyjy-dosty uniwersitet bilim portaly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tk"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-slate-900">
        <AppShell header={<AppHeader />} footer={<SiteFooter />}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
