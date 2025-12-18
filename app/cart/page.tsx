"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import { useCart } from "../context/cart-context";
import {
  useRemoveItemFromCartMutation,
  useUpdateCartItemsMutation,
} from "../hooks/cart";
import Button from "../components/Button";

import { CartItem } from "../types";

const formatPrice = (value: number, currency: string): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(value);
};

type CartItemProps = {
  item: CartItem;
  cartId: string;
};

const CartItemCard = ({ item, cartId }: CartItemProps) => {
  const [updateQuantity, { loading: updatingQuantity }] =
    useUpdateCartItemsMutation();
  const [removeItem, { loading: removingItem }] =
    useRemoveItemFromCartMutation();

  const isLoading = updatingQuantity || removingItem;

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity({
      variables: {
        cartId,
        cartItemUid: item.uid,
        quantity: newQuantity,
      },
      onCompleted: () => {
        toast.success("Cart updated");
      },
    });
  };

  const handleRemoveItem = () => {
    removeItem({
      variables: {
        cartId,
        cartItemUid: item.uid,
      },
      onCompleted: () => {
        toast.success("Product removed from cart");
      },
    });
  };

  return (
    <div className="group relative flex gap-6 rounded-2xl border border-zinc-800 bg-linear-to-br from-zinc-900/80 to-zinc-900/40 p-5 transition-all duration-300 hover:border-zinc-700 hover:shadow-lg hover:shadow-amber-500/5">
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-zinc-900/80 backdrop-blur-sm">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      )}

      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-zinc-800">
        <Image
          src={item.product.thumbnail.url}
          alt={item.product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="112px"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="mb-1 text-lg font-semibold text-white transition-colors group-hover:text-amber-400">
            {item.product.name}
          </h3>
          <p className="text-sm text-zinc-500">SKU: {item.product.sku}</p>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              onClick={() => handleUpdateQuantity(item.quantity - 1)}
              disabled={isLoading || item.quantity <= 1}
              variant="icon"
              size="sm"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </Button>

            <span className="w-8 text-center text-lg font-medium text-white">
              {item.quantity}
            </span>

            <Button
              type="button"
              onClick={() => handleUpdateQuantity(item.quantity + 1)}
              disabled={isLoading}
              variant="icon"
              size="sm"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-zinc-500">
                {formatPrice(
                  item.prices.price.value,
                  item.prices.price.currency
                )}{" "}
                each
              </p>
              <p className="text-xl font-bold text-amber-400">
                {formatPrice(
                  item.prices.row_total.value,
                  item.prices.row_total.currency
                )}
              </p>
            </div>

            <Button
              type="button"
              onClick={handleRemoveItem}
              disabled={isLoading}
              variant="ghost"
              size="md"
              aria-label="Remove item from cart"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartSummary = ({
  subtotal,
  grandTotal,
  currency,
  itemCount,
}: {
  subtotal: number;
  grandTotal: number;
  currency: string;
  itemCount: number;
}) => {
  return (
    <div className="sticky top-8 rounded-2xl border border-zinc-800 bg-linear-to-br from-zinc-900 to-zinc-900/60 p-6">
      <h2 className="mb-6 text-xl font-bold text-white">Order Summary</h2>

      <div className="space-y-4 border-b border-zinc-800 pb-6">
        <div className="flex justify-between text-zinc-400">
          <span>Subtotal ({itemCount} items)</span>
          <span className="text-white">{formatPrice(subtotal, currency)}</span>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <span className="text-lg font-semibold text-white">Total</span>
        <span className="text-2xl font-bold text-amber-400">
          {formatPrice(grandTotal, currency)}
        </span>
      </div>
    </div>
  );
};

const EmptyCart = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-linear-to-br from-zinc-900/80 to-zinc-900/40 px-6 py-20 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-pulse rounded-full bg-amber-500/10 blur-xl" />
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-zinc-800/80">
          <ShoppingCart className="h-16 w-16 text-zinc-600" />
        </div>
      </div>

      <h2 className="mb-3 text-2xl font-bold text-white">Your cart is empty</h2>

      <p className="mb-8 max-w-md text-zinc-400">
        Looks like you haven&apos;t added any items to your cart yet. Start
        shopping to fill it up with amazing products!
      </p>

      <Link
        href="/"
        className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 px-8 py-4 text-lg font-bold text-zinc-900 shadow-lg shadow-amber-500/25 transition-all duration-300 hover:from-amber-400 hover:to-orange-400 hover:shadow-amber-500/40"
      >
        <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
        Continue Shopping
      </Link>
    </div>
  );
};

const CartSkeleton = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <div className="h-28 w-28 animate-pulse rounded-xl bg-zinc-800" />
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="mb-2 h-6 w-48 animate-pulse rounded bg-zinc-800" />
                <div className="h-4 w-24 animate-pulse rounded bg-zinc-800" />
              </div>
              <div className="flex justify-between">
                <div className="flex gap-3">
                  <div className="h-9 w-9 animate-pulse rounded-lg bg-zinc-800" />
                  <div className="h-9 w-8 animate-pulse rounded bg-zinc-800" />
                  <div className="h-9 w-9 animate-pulse rounded-lg bg-zinc-800" />
                </div>
                <div className="h-8 w-24 animate-pulse rounded bg-zinc-800" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 h-6 w-32 animate-pulse rounded bg-zinc-800" />
        <div className="space-y-4">
          <div className="flex justify-between">
            <div className="h-4 w-24 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-16 animate-pulse rounded bg-zinc-800" />
          </div>
          <div className="flex justify-between">
            <div className="h-4 w-20 animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-12 animate-pulse rounded bg-zinc-800" />
          </div>
        </div>
        <div className="mt-6 border-t border-zinc-800 pt-6">
          <div className="flex justify-between">
            <div className="h-6 w-16 animate-pulse rounded bg-zinc-800" />
            <div className="h-8 w-24 animate-pulse rounded bg-zinc-800" />
          </div>
        </div>
        <div className="mt-8 h-14 animate-pulse rounded-xl bg-zinc-800" />
      </div>
    </div>
  );
};

const CartPage = () => {
  const { cart, cartId, loading } = useCart();

  const hasItems = cart && cart.items && cart.items.length > 0;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-zinc-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-amber-900/10 via-zinc-950 to-zinc-950" />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <Link
          href="/"
          className="group justify-self-start flex mb-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm text-zinc-400 transition-all hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Continue Shopping
        </Link>
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Shopping Cart
            </h1>
            {hasItems && (
              <p className="mt-2 text-zinc-400">
                {cart.total_quantity} item(s) in your cart
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <CartSkeleton />
        ) : !hasItems ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {cart.items.map((item) => (
                <CartItemCard key={item.uid} item={item} cartId={cartId!} />
              ))}
            </div>

            <div>
              <CartSummary
                subtotal={cart.prices.subtotal_excluding_tax.value}
                grandTotal={cart.prices.grand_total.value}
                currency={cart.prices.grand_total.currency}
                itemCount={cart.total_quantity}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
