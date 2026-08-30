"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
export function Header() {
  const { count } = useCart();
  return <header className="sticky top-0 z-20 border-b border-emerald-100 bg-white/95 backdrop-blur">
    <div className="container-wide flex h-18 items-center justify-between gap-5 py-3">
      <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-brand"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-2xl text-white">দ</span><span>Daily<span className="text-amber-500">Lagbe</span><small className="ml-2 hidden text-[10px] font-medium uppercase tracking-widest text-slate-400 sm:inline">Dhaka groceries</small></span></Link>
      <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex"><Link href="/products" className="hover:text-brand">Shop all</Link><Link href="/#categories" className="hover:text-brand">Categories</Link><Link href="/track" className="hover:text-brand">Track order</Link></nav>
      <div className="flex items-center gap-2"><Link href="/track" className="rounded-full p-2 text-lg hover:bg-emerald-50 md:hidden">⌕</Link><Link href="/cart" className="relative flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-brand hover:bg-emerald-100"><span className="text-lg">🛒</span><span className="hidden sm:inline">Cart</span>{count > 0 && <b className="absolute -right-1 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-amber-500 px-1 text-xs text-white">{count}</b>}</Link></div>
    </div>
  </header>;
}
