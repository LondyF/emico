export type Cart = {
  id: string;
  total_quantity: number;
  items: CartItem[];
  prices: {
    grand_total: {
      value: number;
      currency: string;
    };
    subtotal_excluding_tax: {
      value: number;
      currency: string;
    };
  };
};

export type CartItem = {
  uid: string;
  quantity: number;
  product: {
    name: string;
    sku: string;
    thumbnail: {
      url: string;
    };
  };
  prices: {
    row_total: {
      value: number;
      currency: string;
    };
    price: { value: number; currency: string };
  };
};
