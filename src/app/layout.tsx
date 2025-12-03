import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My App",
  description: "A sample Next.js application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {/* Navbar placeholder */}
        {/* <Navbar /> */}

        <main className="flex flex-col min-h-screen">
          {children}
        </main>

        {/* Footer placeholder */}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
