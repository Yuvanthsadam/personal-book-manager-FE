import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";
import QueryProvider from "@/providers/QueryProvider"; // 1. Import QueryProvider
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Personal Book Manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <QueryProvider> {/* Wrap children inside QueryProvider */}
            <Toaster position="top-right" reverseOrder={false} />
            {children}
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}