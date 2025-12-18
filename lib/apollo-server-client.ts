import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const API_URL = "https://magento.emico.dev/graphql";

export const getServerApolloClient = () => {
  return new ApolloClient({
    link: new HttpLink({
      uri: API_URL,
      fetchOptions: {
        next: { revalidate: 60 },
      },
    }),
    cache: new InMemoryCache(),
    ssrMode: true,
  });
};
