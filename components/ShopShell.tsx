import { CartProvider } from "./CartProvider";
import { Header } from "./Header";
import { SiteFooter } from "./SiteFooter";
export default function ShopShell({ children }: { children: React.ReactNode }) { return <CartProvider><Header /><main className="flex-1">{children}</main><SiteFooter /></CartProvider>; }
