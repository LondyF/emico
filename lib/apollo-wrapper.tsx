"use client";

import { ReactNode, useMemo } from "react";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

const API_URL = "/api/graphql";

export const ApolloWrapper = ({ children }: { children: ReactNode }) => {
  const client = useMemo(() => {
    return new ApolloClient({
      link: new HttpLink({ uri: API_URL }),
      cache: new InMemoryCache(),
    });
  }, []);

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
