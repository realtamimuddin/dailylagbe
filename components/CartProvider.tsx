"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/data";
export type CartItem = Product & { quantity: number };
type CartContextValue = { items: CartItem[]; add: (product: Product) => void; remove: (id: string) => void; setQuantity: (id: string, quantity: number) => void; clear: () => void; subtotal: number; count: number };
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => { if (typeof window === "undefined") return []; const saved = localStorage.getItem("dailylagbe-cart"); return saved ? JSON.parse(saved) : []; });
  useEffect(() => { localStorage.setItem("dailylagbe-cart", JSON.stringify(items)); }, [items]);
  const value = useMemo(() => ({ items, add: (product: Product) => setItems(old => { const found = old.find(i => i.id === product.id); return found ? old.map(i => i.id === product.id ? {...i, quantity:i.quantity+1} : i) : [...old, {...product, quantity:1}]; }), remove: (id: string) => setItems(old => old.filter(i => i.id !== id)), setQuantity: (id: string, quantity: number) => setItems(old => quantity < 1 ? old.filter(i => i.id !== id) : old.map(i => i.id === id ? {...i, quantity} : i)), clear: () => setItems([]), subtotal: items.reduce((sum, i) => sum + i.price * i.quantity, 0), count: items.reduce((sum, i) => sum + i.quantity, 0) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error("useCart must be used inside CartProvider"); return context; }
