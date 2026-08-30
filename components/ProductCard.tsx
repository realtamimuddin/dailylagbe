"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/data";
export function money(value: number) { return `৳${value.toLocaleString("en-BD")}`; }
export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return <article className="group overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <Link href={`/products/${product.slug}`} className="block"><div className="pattern relative grid h-44 place-items-center bg-emerald-50"><span className="text-7xl transition group-hover:scale-110">{product.image}</span>{!product.available && <span className="absolute left-3 top-3 rounded-full bg-slate-700 px-2 py-1 text-[10px] font-bold uppercase text-white">Unavailable</span>}</div></Link>
    <div className="p-4"><Link href={`/products/${product.slug}`}><p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-600">{product.category.name}</p><h3 className="min-h-11 font-bold text-slate-800 group-hover:text-brand">{product.name}</h3></Link><div className="mt-4 flex items-center justify-between gap-2"><div><strong className="text-lg text-brand">{money(product.price)}</strong><small className="ml-1 text-xs text-slate-400">/ {product.unit}</small></div><button onClick={() => add(product)} disabled={!product.available} className="rounded-full bg-brand px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300">+ Add</button></div></div>
  </article>;
}
