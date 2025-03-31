  import type { Metadata } from "next";
  import { Inter } from "next/font/google";
  import "./globals.css";
  import { Toaster } from "sonner";

  const inter = Inter({ subsets: ["latin"] });

  export const metadata: Metadata = {
    title: "Atlas Search Harmony",
    description: "Advanced search utility for analyzing large-scale data with powerful text search capabilities",
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en">
        <body className={`${inter.className} bg-background text-foreground`}>
          {children}
          <Toaster />
        </body>
      </html>
    );
  }
