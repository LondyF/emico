import { gql } from "@apollo/client";
import Image from "next/image";
import Link from "next/link";

import { getServerApolloClient } from "@/lib/apollo-server-client";

import { Product } from "./types/product";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <li key={product.sku}>
      <Link
        href={`/products/${product.url_key}`}
        className="block border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow"
      >
        {product.image && (
          <Image
            src={product.image.url}
            alt={product.image.label || product.name}
            width={400}
            height={192}
            className="object-cover rounded mb-4 w-auto h-auto"
          />
        )}
        <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
        {product.price_range && (
          <p className="text-lg font-bold text-orange-600 mb-2">
            {product.price_range.minimum_price.final_price.currency}{" "}
            {product.price_range.minimum_price.final_price.value}
          </p>
        )}
        {product.description && (
          <div
            className="text-gray-500 text-sm line-clamp-3"
            dangerouslySetInnerHTML={{
              __html: product.description.html,
            }}
          />
        )}
      </Link>
    </li>
  );
};

type GetProductsData = {
  products: {
    items: Product[];
  };
};

const GET_PRODUCTS = gql`
  query GetProducts {
    products(search: "bag") {
      items {
        sku
        name
        url_key
        description {
          html
        }
        price_range {
          minimum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
          }
        }
        image {
          url
          label
        }
      }
    }
  }
`;

const getProducts = async () => {
  try {
    const client = getServerApolloClient();
    const result = await client.query<GetProductsData>({
      query: GET_PRODUCTS,
    });

    if (result.error) {
      throw result.error;
    }

    return result.data?.products?.items || [];
  } catch {
    return [];
  }
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      {products.length === 0 ? (
        <p className="text-gray-600">No products found.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </ul>
      )}
    </div>
  );
}
