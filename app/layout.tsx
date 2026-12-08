import type { Metadata } from "next";
import Image from "next/image";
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
  title: "VERDANT",
  description: "Pleasure, naturally.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative isolate flex min-h-screen flex-col items-center justify-center font-sans">
        <div className="botanical-background fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            src="/verdant-satin.mp4"
            poster="/verdant-satin-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <Image
          src="/logo1.png"
          alt="Verdant"
          width={144}
          height={96}
          sizes="(min-width: 640px) 144px, 108px"
          loading="eager"
          className="absolute left-4 top-4 h-auto w-[108px] sm:left-6 sm:top-6 sm:w-36"
        />
        {children}
      </body>
    </html>
  );
}
