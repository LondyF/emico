import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";

import { ApolloWrapper } from "@/lib/apollo-wrapper";

import Navbar from "./components/Navbar";
import { CartProvider } from "./context/cart-context";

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
  title: "Shop",
  description: "Shopping haha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950`}
      >
        <ApolloWrapper>
          <CartProvider>
            <Navbar />
            {children}
            <ToastContainer theme="dark" autoClose={1000} />
          </CartProvider>
        </ApolloWrapper>
      </body>
    </html>
  );
}
