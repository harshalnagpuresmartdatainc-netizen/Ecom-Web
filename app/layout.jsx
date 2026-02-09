import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import GoogleOAuthWrapper from "@/components/providers/GoogleOAuthWrapper";
import { Toaster } from "sonner";

export const metadata = {
  title: "nAia - Ecommerce Store",
  description: "Where Fashion Meets Intelligence - AI-powered fashion e-commerce platform",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Poppins:wght@500&family=Roboto:ital,wght@0,100..900;1,100..900&family=Goldman:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <GoogleOAuthWrapper>
          <StoreProvider>
            <Toaster position="top-right" />
            {children}
          </StoreProvider>
        </GoogleOAuthWrapper>
      </body>
    </html>
  );
}
