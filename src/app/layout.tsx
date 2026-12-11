import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/sites/furnituno/store-provider";
import { LenisProvider } from "@/components/sites/furnituno/lenis-provider";
import { SiteHeader } from "@/components/sites/furnituno/header";
import { SiteFooter } from "@/components/sites/furnituno/footer";
import { BagDrawer } from "@/components/sites/furnituno/bag-drawer";
import { PromoModal } from "@/components/sites/furnituno/promo-modal";

export const metadata: Metadata = {
  title: "Furnituno India — Bespoke Design Studio",
  description:
    "Bespoke Indian craftsmanship, international furniture sourcing, interior styling, and turnkey coordination for homes, hotels, and commercial spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#151311]">
        <StoreProvider>
          <LenisProvider />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BagDrawer />
          <PromoModal />
        </StoreProvider>
      </body>
    </html>
  );
}
