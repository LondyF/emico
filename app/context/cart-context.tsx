"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { NetworkStatus } from "@apollo/client";

import { useCartQuery, useCreateCartMutation } from "../hooks/cart";
import { Cart } from "../types";

const CART_ID_LOCAL_STORAGE_KEY = "awesome_cart_id";

type CartContextType = {
  cartId: string | null;
  cart: Cart | null;
  loading: boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartId, setCartId] = useState<string | null>(null);

  const { data: cartData, loading, networkStatus } = useCartQuery(cartId);

  const [createCartMutation] = useCreateCartMutation();

  React.useEffect(() => {
    const initCart = async () => {
      const id = localStorage.getItem(CART_ID_LOCAL_STORAGE_KEY);

      if (!id) {
        createCartMutation({
          onCompleted: (data) => {
            const cardId = data.createGuestCart.cart.id;

            localStorage.setItem(CART_ID_LOCAL_STORAGE_KEY, cardId);
            setCartId(cardId);
          },
        });
      } else {
        setCartId(id);
      }
    };

    initCart();
  }, [createCartMutation]);

  const isInitialLoading = loading && networkStatus === NetworkStatus.loading;

  return (
    <CartContext.Provider
      value={{
        cartId,
        cart: cartData?.cart ?? null,
        loading: isInitialLoading || !cartId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};
