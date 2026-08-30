"use client";
import { useMemo, useState } from "react";
import { categories } from "@/lib/data";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";
export default function Catalog({ products, initialCategory = "all" }: { products: Product[]; initialCategory?: string }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState(initialCategory);
  const filtered = useMemo(() => products.filter(p => (category === "all" || p.category.slug === category) && p.name.toLowerCase().includes(query.toLowerCase())), [products, query, category]);
  return <><div className="mb-8 grid gap-3 md:grid-cols-[1fr_240px]"><label className="relative"><span className="sr-only">Search products</span><span className="absolute left-4 top-3 text-xl">⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search rice, vegetables, snacks..." className="w-full rounded-xl border border-emerald-100 bg-white py-3 pl-11 pr-4 outline-none ring-brand focus:ring-2" /></label><select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-emerald-100 bg-white px-4 py-3 font-semibold outline-none focus:ring-2 focus:ring-brand"><option value="all">All categories</option>{categories.map(c => <option key={c.slug} value={c.slug}>{c.emoji} {c.name}</option>)}</select></div><p className="mb-4 text-sm text-slate-500">{filtered.length} products found</p>{filtered.length ? <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div> : <div className="rounded-2xl bg-white py-20 text-center"><p className="text-5xl">🧺</p><h3 className="mt-4 text-xl font-bold">No products found</h3><p className="mt-1 text-slate-500">Try a different search.</p></div>}</>;
}
