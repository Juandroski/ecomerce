import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-commerce App",
  description: "Next.js E-commerce Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <CartDrawer />
        </ThemeProvider>
      </body>
    </html>
  );
}
