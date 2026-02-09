import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getSiteConfig } from "@/lib/server-data";
import type { ReactNode } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap"
});

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  return {
    title: {
      default: config.seo.title,
      template: "%s | Code Matrix"
    },
    description: config.seo.description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    openGraph: {
      title: config.seo.title,
      description: config.seo.description,
      type: "website",
      siteName: "Code Matrix"
    },
    twitter: {
      card: "summary_large_image",
      title: config.seo.title,
      description: config.seo.description
    }
  };
}

export default async function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  const config = await getSiteConfig();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen bg-cm-bg text-cm-fg">
            <Header config={config} />
            <main className="overflow-hidden">{children}</main>
            <Footer config={config} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
