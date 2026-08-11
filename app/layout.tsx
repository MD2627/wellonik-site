import type { Metadata } from "next";
import { SmoothScroll } from "./components/SmoothScroll";
import { WhatsAppButton } from "./components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wellonik Design Studio — Global Creative Agency",
  description: "Premium brand identities, digital experiences and marketing strategies for businesses that refuse to blend in.",
  icons: { icon: "/assets/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
