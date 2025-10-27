import { graphql } from "react-relay";
export const CLIENTS_PAGE_QUERY = graphql`
  query ClientsPageQuery($first: Int!, $after: String, $search: String) {
    ...ClientsPage_clients
      @arguments(first: $first, after: $after, search: $search)
  }
`;

export const CLIENTS_PAGE_FRAGMENT = graphql`
  fragment ClientsPage_clients on Query
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    search: { type: "String" }
  )
  @refetchable(queryName: "ClientsPagePaginationQuery") {
    clients(first: $first, after: $after, search: $search)
      @connection(key: "ClientsPage_clients", filters: ["search"]) {
      totalCount
      edges {
        cursor
        node {
          id
          name
          email
          phone
          address
          status
          updatedAt
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;
