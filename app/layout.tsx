import type { Metadata } from "next";
import "./globals.css";
import ShopShell from "@/components/ShopShell";

export const metadata: Metadata = {
  title: "DailyLagbe | Fresh groceries, delivered daily",
  description: "Dhaka's friendly neighborhood grocery delivery service.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body className="min-h-screen flex flex-col"><ShopShell>{children}</ShopShell></body></html>;
}
