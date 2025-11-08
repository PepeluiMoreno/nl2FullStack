// frontend-template/src/apollo.ts
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client/core'

const GRAPHQL_URL =
  (window as any).__APP_ENV__?.GRAPHQL_URL ||
  import.meta.env.VITE_GRAPHQL_URL ||
  'http://localhost:8040/graphql'

const link = new HttpLink({ uri: GRAPHQL_URL })

export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
})

