"use client";

import Link from "next/link";
import { ShoppingCart as ShoppingCartIcon } from "lucide-react";

import { useCart } from "@/app/context/cart-context";

const ShoppingCart = () => {
  const { cart } = useCart();

  return (
    <div className="flex items-center gap-4">
      <Link
        href="/cart"
        className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800/50 text-zinc-300 ring-1 ring-zinc-700 transition-all duration-200 hover:bg-zinc-700 hover:text-amber-400 hover:ring-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
      >
        <ShoppingCartIcon className="h-6 w-6" />
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-zinc-900 transition-opacity">
          {cart?.total_quantity ?? 0}
        </span>
      </Link>
    </div>
  );
};

export default ShoppingCart;
