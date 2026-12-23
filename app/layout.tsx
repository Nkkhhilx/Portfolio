import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Dhiman | Interactive CV",
  description: "Nikhil Dhiman, full-stack developer. Projects, skills and education.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Nikhil Dhiman | Interactive CV",
    description: "Nikhil Dhiman, full-stack developer. Projects, skills and education.",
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
      <body className="min-h-full overflow-x-hidden bg-black text-zinc-100">
        {children}
      </body>
    </html>
  );
}
