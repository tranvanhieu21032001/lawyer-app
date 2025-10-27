import { graphql } from "react-relay";

export const CASES_PAGE_QUERY = graphql`
  query CasesPageQuery($first: Int!, $after: String, $search: String) {
    ...CasesPage_cases @arguments(first: $first, after: $after, search: $search)
  }
`;

export const CASES_PAGE_FRAGMENT = graphql`
  fragment CasesPage_cases on Query
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    search: { type: "String" }
  )
  @refetchable(queryName: "CasesPagePaginationQuery") {
    cases(first: $first, after: $after, search: $search)
      @connection(key: "CasesPage_cases", filters: ["search"]) {
      totalCount
      edges {
        cursor
        node {
          id
          name
          caseCode
          client {
            id
            name
          }
          opposingParty
          filingDate
          status
          createdAt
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
