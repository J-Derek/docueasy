import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DocuGen Kenya | AI Document Generator",
  description: "AI-powered document generator built for Kenyan professionals. Pick a document. Fill a form. Download in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-neutral-50 flex flex-col`}>
        <header className="border-b bg-white">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl text-neutral-900">DocuGen<span className="text-blue-600">Kenya</span></span>
            </div>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t bg-white py-8">
          <div className="container mx-auto px-4 text-center text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} DocuGen Kenya. Built for Kenyan professionals.
          </div>
        </footer>
      </body>
    </html>
  );
}
