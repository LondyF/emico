export type Product = {
  sku: string;
  name: string;
  url_key: string;
  description?: {
    html: string;
  };
  media_gallery?: {
    url: string;
    label: string;
    position: number;
    disabled: boolean;
  }[];
  price_range?: {
    minimum_price: {
      regular_price: {
        value: number;
        currency: string;
      };
      final_price: {
        value: number;
        currency: string;
      };
    };
  };
  image?: {
    url: string;
    label?: string;
  };
};
