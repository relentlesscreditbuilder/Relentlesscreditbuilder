import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Relentless Credit Builder | Repair Credit. Unlock Funding.",
    template: "%s · Relentless Credit Builder",
  },
  description:
    "Relentless Credit Builder audits, disputes, and rebuilds your credit file with a clear, tracked plan — then helps position you for business funding. Tampa-based, working nationwide.",
  metadataBase: new URL("https://relentless-credit-builder.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
