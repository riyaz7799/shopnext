// ============================================================
// SHOPNEXT — CartItem Component
// ============================================================

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

export function CartItem({ item, onRemove, onUpdateQuantity }: CartItemProps) {
  const { product, quantity } = item;

  return (
    <article className="flex items-start gap-3 py-4 border-b border-neutral-100 last:border-0" aria-label={product.title}>
      <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100">
        <Image src={product.image} alt={product.title} fill className="object-contain p-1.5" sizes="64px" />
      </div>
      <div className="flex-1 min-w-0">
        <Link href={`/products/${product.id}`} className="block text-sm font-semibold text-neutral-900 line-clamp-2 leading-snug hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:underline mb-1">
          {product.title}
        </Link>
        <p className="text-xs text-neutral-400 capitalize mb-2">{product.category}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden" role="group" aria-label={`Quantity for ${product.title}`}>
            <button onClick={() => onUpdateQuantity(product.id, quantity - 1)} aria-label="Decrease quantity" disabled={quantity <= 1} className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500">
              <Minus size={12} aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-neutral-900" aria-live="polite">{quantity}</span>
            <button onClick={() => onUpdateQuantity(product.id, quantity + 1)} aria-label="Increase quantity" className="w-7 h-7 flex items-center justify-center text-neutral-500 hover:bg-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500">
              <Plus size={12} aria-hidden="true" />
            </button>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-neutral-900">{formatCurrency(product.price * quantity)}</p>
            {quantity > 1 && <p className="text-xs text-neutral-400">{formatCurrency(product.price)} each</p>}
          </div>
        </div>
      </div>
      <button onClick={() => onRemove(product.id)} aria-label={`Remove ${product.title} from cart`} className="shrink-0 p-1.5 rounded-lg text-neutral-300 hover:text-red-500 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
        <Trash2 size={14} aria-hidden="true" />
      </button>
    </article>
  );
}

export default CartItem;
