import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";

import { Cart } from "../types";

type CreateGuestCartResponse = {
  createGuestCart: {
    cart: {
      id: string;
    };
  };
};

const CREATE_GUEST_CART = gql`
  mutation CreateGuestCart {
    createGuestCart {
      cart {
        id
      }
    }
  }
`;

export const useCreateCartMutation = () => {
  return useMutation<CreateGuestCartResponse>(CREATE_GUEST_CART);
};

const GET_CART = gql`
  query GetCart($cartId: String!) {
    cart(cart_id: $cartId) {
      id
      total_quantity
      items {
        uid
        quantity
        product {
          name
          sku
          thumbnail {
            url
          }
        }
        prices {
          row_total {
            value
            currency
          }
          price {
            value
            currency
          }
        }
      }
      prices {
        grand_total {
          value
          currency
        }
        subtotal_excluding_tax {
          value
          currency
        }
      }
    }
  }
`;

type GetCartResponse = {
  cart: Cart;
};

export const useCartQuery = (cartId: string | null) => {
  return useQuery<GetCartResponse>(GET_CART, {
    variables: { cartId },
    skip: !cartId,
    notifyOnNetworkStatusChange: true,
  });
};

const ADD_TO_CART = gql`
  mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {
    addProductsToCart(
      cartId: $cartId
      cartItems: [{ sku: $sku, quantity: $quantity }]
    ) {
      cart {
        id
      }
    }
  }
`;

export const useAddToCartMutation = () => {
  return useMutation(ADD_TO_CART, {
    refetchQueries: ["GetCart"],
  });
};

const UPDATE_CART_ITEMS = gql`
  mutation UpdateCartItems(
    $cartId: String!
    $cartItemUid: ID!
    $quantity: Float!
  ) {
    updateCartItems(
      input: {
        cart_id: $cartId
        cart_items: [{ cart_item_uid: $cartItemUid, quantity: $quantity }]
      }
    ) {
      cart {
        id
      }
    }
  }
`;

export const useUpdateCartItemsMutation = () => {
  return useMutation(UPDATE_CART_ITEMS, {
    refetchQueries: ["GetCart"],
  });
};

const REMOVE_ITEM_FROM_CART = gql`
  mutation RemoveItemFromCart($cartId: String!, $cartItemUid: ID!) {
    removeItemFromCart(
      input: { cart_id: $cartId, cart_item_uid: $cartItemUid }
    ) {
      cart {
        id
      }
    }
  }
`;

export const useRemoveItemFromCartMutation = () => {
  return useMutation(REMOVE_ITEM_FROM_CART, {
    refetchQueries: ["GetCart"],
  });
};
