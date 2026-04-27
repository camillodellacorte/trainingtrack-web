import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Training Tracker — L'allenamento che ti ascolta",
  description:
    "App Flutter per atleti: allenamenti guidati da gesture e comandi vocali offline, con sync cloud e resoconti dettagliati.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-full flex flex-col bg-bg text-text">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
