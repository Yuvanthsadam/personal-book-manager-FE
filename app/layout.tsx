import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";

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
          <Toaster
            position="top-right"
            reverseOrder={false}
          />

          {children}
        </AuthProvider>
      </body>
    </html>
  );
}