import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Dhiman | AI Portfolio",
  description: "An AI-powered portfolio interface for Nikhil Dhiman.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Nikhil Dhiman | AI Portfolio",
    description: "An AI-powered portfolio interface for Nikhil Dhiman.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full overflow-x-hidden lg:h-svh lg:overflow-hidden bg-black text-zinc-100">
        {children}
      </body>
    </html>
  );
}
