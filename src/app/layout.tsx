import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ClerkProvider} from '@clerk/nextjs'


const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Appbuilder — Describe your website. We build it.",
    template: "%s · Appbuilder",
  },
  description:
    "Appbuilder is an AI website builder that turns plain English into a live, responsive Next.js site — with production-grade code you can preview, refine, and keep.",
  applicationName: "Appbuilder",
  keywords: [
    "AI website builder",
    "AI site builder",
    "Next.js builder",
    "prompt to website",
    "Appbuilder",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
          {children}
          </QueryProvider>
        </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}