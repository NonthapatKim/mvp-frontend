import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/store/provider";

import LoginModalWrapper from '@/app/components/LoginModalWrapper';

export const metadata: Metadata = {
  title: "ซื้อขายตั๋ว ไม่น่ากลัวอีกต่อไป | Tixxa",
  description: "ซื้อขายตั๋ว ไม่น่ากลัวอีกต่อไป",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
          <LoginModalWrapper />
        </ReduxProvider>
      </body>
    </html>
  );
}
