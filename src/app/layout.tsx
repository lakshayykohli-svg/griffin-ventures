import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";

export const metadata: Metadata = {
  title: "Griffin Ventures — Premier Youth-Led MUN & Leadership Circuit | Delhi & Pan-India",
  description:
    "Commitment Towards Quality. Delivering Delhi NCR's flagship Model United Nations conferences across the GD Goenka circuit, University of Delhi campuses, and Siliguri since 2023.",
  keywords: [
    "Griffin Ventures",
    "Model United Nations Delhi",
    "The Griffin Youth Summit",
    "GD Goenka MUN",
    "Siliguri MUN",
    "Nayan Bansal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#09090B] font-sans text-[#F5F4F0] antialiased">
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
