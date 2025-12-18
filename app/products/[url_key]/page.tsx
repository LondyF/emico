import { gql } from "@apollo/client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { getServerApolloClient } from "@/lib/apollo-server-client";
import AddToCartButton from "@/app/components/AddToCartButton";
import ImageGallery from "@/app/components/ImageGallery";
import { Product } from "@/app/types";

type GetProductByUrlKeyQueryResult = {
  route: Product | null;
};

const GET_PRODUCT_BY_URL_KEY = gql`
  query GetProductByUrlKey($url: String!) {
    route(url: $url) {
      __typename
      relative_url
      ... on SimpleProduct {
        sku
        name
        image {
          url
          label
        }
        media_gallery {
          url
          label
          position
          disabled
        }
        description {
          html
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
  }
`;

const getProductByUrlKey = async (url_key: string) => {
  const client = getServerApolloClient();
  const result = await client.query<GetProductByUrlKeyQueryResult>({
    query: GET_PRODUCT_BY_URL_KEY,
    variables: { url: url_key },
  });

  if (result.error) {
    throw result.error;
  }

  return result.data?.route ?? null;
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ url_key: string }>;
}) {
  const { url_key } = await params;

  const product = await getProductByUrlKey(url_key + ".html");

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Product Not Found
          </h1>
          <p className="text-gray-600">
            We couldn&apos;t find the product you&apos;re looking for.
          </p>
        </div>
      </div>
    );
  }

  const { name, price_range, description, media_gallery, image } = product;
  const price = price_range?.minimum_price?.final_price;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Link
        href="/"
        className="group justify-self-start flex mb-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm text-zinc-400 transition-all hover:border-zinc-700 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Continue Shopping
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <ImageGallery media_gallery={media_gallery} image={image} />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">
              {name}
            </h1>
            <div className="flex items-baseline gap-4">
              {price && (
                <span className="text-3xl font-bold text-orange-600">
                  {price.currency} {price.value.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {description && (
            <div className="border-t border-b border-gray-200 py-6">
              <h3 className="text-sm font-medium text-zinc-700 mb-4 uppercase tracking-wide">
                Description
              </h3>
              <div
                className="prose prose-sm max-w-none text-gray-400 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: description.html }}
              />
            </div>
          )}

          <div className="mt-auto pt-6">
            <AddToCartButton sku={product.sku!} quantity={1} />
          </div>
        </div>
      </div>
    </div>
  );
}
