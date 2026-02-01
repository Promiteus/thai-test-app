import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/headers/Header";
import MainLayout from "./layouts/MainLayout";
import StoreProvider from "./redux/StoreProvider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Test App",
  description: "Тайландская недвижимость",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`flex justify-center`}>       
        <StoreProvider>
          <div className="flex justify-center w-full">
            <MainLayout>
              <Header />
              {children}
            </MainLayout>
          </div>
        </StoreProvider>          
      </body>
    </html>
  );
}
