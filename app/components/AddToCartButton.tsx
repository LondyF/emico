"use client";

import { Loader } from "lucide-react";
import { toast } from "react-toastify";

import { useCart } from "@/app/context/cart-context";

import { useAddToCartMutation } from "../hooks/cart";

import Button from "./Button";

export default function AddToCartButton({
  sku,
  quantity,
}: {
  sku: string;
  quantity: number;
}) {
  const { cartId } = useCart();

  const [addToCart, { loading }] = useAddToCartMutation();

  const handleAddToCart = async () => {
    await addToCart({
      variables: { cartId, sku, quantity },
      onCompleted: () => {
        toast.success("Product added to cart");
      },
      onError: () => {
        toast.error("Failed to add product to cart");
      },
    });
  };

  return (
    <Button
      onClick={handleAddToCart}
      loading={loading}
      variant="primary"
      size="lg"
      className="mt-8"
    >
      {loading ? (
        <>
          <Loader className="animate-spin h-5 w-5 text-white" />
          <span>Adding...</span>
        </>
      ) : (
        "Add to Cart"
      )}
    </Button>
  );
}
