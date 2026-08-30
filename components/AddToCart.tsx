"use client";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { useCart } from "./CartProvider";
export default function AddToCart({ product }: { product: Product }) { const { add } = useCart(); const [added, setAdded] = useState(false); return <button onClick={() => { add(product); setAdded(true); }} className="mt-8 w-full rounded-xl bg-brand px-6 py-4 font-bold text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-800">{added ? "✓ Added to cart — keep shopping" : "Add to cart"}</button>; }
