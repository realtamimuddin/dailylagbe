import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import AddToCart from "@/components/AddToCart";
export function generateStaticParams() { return products.map(p => ({ slug:p.slug })); }
export default async function ProductPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params; const product = products.find(p => p.slug === slug); if (!product) notFound();
  return <div className="container-wide py-10"><Link href="/products" className="text-sm font-bold text-brand">← Back to shop</Link><div className="mt-6 grid gap-10 md:grid-cols-2"><div className="pattern grid min-h-[380px] place-items-center rounded-3xl bg-emerald-50"><span className="text-[10rem]">{product.image}</span></div><div className="flex flex-col justify-center"><p className="font-black uppercase tracking-widest text-brand">{product.category.emoji} {product.category.name}</p><h1 className="mt-3 text-4xl font-black text-[#123d2d]">{product.name}</h1><p className="mt-5 leading-7 text-slate-600">{product.description}</p><div className="mt-8 flex items-end gap-2"><strong className="text-4xl text-brand">৳{product.price.toLocaleString("en-BD")}</strong><span className="pb-1 text-slate-400">per {product.unit}</span></div><AddToCart product={product} /></div></div><section className="mt-16"><h2 className="mb-5 text-2xl font-black text-[#123d2d]">You may also like</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter(p => p.category.slug === product.category.slug && p.id !== product.id).slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}</div></section></div>;
}
