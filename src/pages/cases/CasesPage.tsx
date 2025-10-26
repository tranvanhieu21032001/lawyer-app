import { useEffect, useMemo, useState, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";
import { Button } from "../../components/button/Button";
import { SelectFilter } from "../../components/select/SelectFilter";
import { useAppSelector } from "../../app/hooks";
import { selectAccessToken } from "../../features/auth/authSelectors";
import {
  caseStatusLabels,
  caseStatusStyles,
  matchesFilter,
  type CaseStatusValue,
} from "../../features/cases/status";
import type { CasesPageQuery } from "../../__generated__/CasesPageQuery.graphql";
import type { CasesPage_cases$key } from "../../__generated__/CasesPage_cases.graphql";
import type { CasesPagePaginationQuery } from "../../__generated__/CasesPagePaginationQuery.graphql";

const CASE_FILTERS = ["All", "Active", "Flagged", "Completed"] as const;
type CaseFilter = (typeof CASE_FILTERS)[number];

const PAGE_SIZE = 25;

const CASES_PAGE_QUERY = graphql`
  query CasesPageQuery($first: Int!, $after: String, $search: String) {
    ...CasesPage_cases @arguments(first: $first, after: $after, search: $search)
  }
`;

const CASES_PAGE_FRAGMENT = graphql`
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

export function CasesPage() {
  const navigate = useNavigate();
  const accessToken = useAppSelector(selectAccessToken);
  const [filter, setFilter] = useState<CaseFilter>("All");
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!accessToken) {
      navigate("/login", { replace: true });
    }
  }, [accessToken, navigate]);

  const queryData = useLazyLoadQuery<CasesPageQuery>(
    CASES_PAGE_QUERY,
    {
      first: PAGE_SIZE,
      after: null,
      search: search.trim() ? search.trim() : null,
    },
    { fetchPolicy: "store-and-network" }
  );

  const { data, loadNext, hasNext, isLoadingNext, refetch } =
    usePaginationFragment<CasesPagePaginationQuery, CasesPage_cases$key>(
      CASES_PAGE_FRAGMENT,
      queryData
    );

  const connection = data.cases;
  const cases =
    connection?.edges
      ?.map((edge) => edge?.node)
      .filter((node): node is NonNullable<typeof node> => Boolean(node)) ?? [];

  const filteredCases = useMemo(
    () =>
      cases.filter((item) =>
        matchesFilter(item.status as CaseStatusValue, filter)
      ),
    [cases, filter]
  );

  const totalCount = connection?.totalCount ?? 0;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    startTransition(() => {
      refetch(
        {
          first: PAGE_SIZE,
          after: null,
          search: value.trim() ? value.trim() : null,
        },
        { fetchPolicy: "network-only" }
      );
    });
  };

  const handleNextPage = () => {
    if (!hasNext) return;
    loadNext(PAGE_SIZE);
  };

  const showLoading = isPending || isLoadingNext;
  const hasResults = filteredCases.length > 0;

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Case roster</h3>
          <p className="text-sm text-slate-500">
            Track progress and status for every active matter.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate("/cases/new")}>
          New Case
        </Button>
      </header>

      <div className="mb-2 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search cases by name, client, or case number..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          value={search}
          onChange={(event) => handleSearchChange(event.target.value)}
        />
        <SelectFilter
          options={CASE_FILTERS}
          value={filter}
          onChange={(next) => setFilter(next as CaseFilter)}
        />
      </div>

      <div className="mb-4 flex gap-2 border-b border-slate-200">
        {CASE_FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            className={`rounded-t-lg px-4 py-2 text-sm font-medium transition-colors ${
              filter === option
                ? "border-b-2 border-blue-600 bg-blue-50 text-blue-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
            }`}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="overflow-x-hidden">
        <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Case
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Client
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Opposing party
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Filing date
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Status
                </th>
                <th className="px-4 py-3 font-semibold whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {showLoading ? (
                <tr>
                  <td
                    className="px-4 py-6 text-center text-slate-500"
                    colSpan={6}
                  >
                    Loading cases…
                  </td>
                </tr>
              ) : !hasResults ? (
                <tr>
                  <td
                    className="px-4 py-6 text-center text-slate-500"
                    colSpan={6}
                  >
                    No cases found.
                  </td>
                </tr>
              ) : (
                filteredCases.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                      <button
                        className="cursor-pointer text-left hover:underline"
                        type="button"
                        onClick={() => navigate(`/cases/${item.id}`)}
                      >
                        {item.name}
                      </button>
                      <p className="text-xs text-slate-500">
                        Case Number: {item.number ?? "Unassigned"}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                      {item.client?.name ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                      {item.opposingParty}
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                      {new Date(item.filingDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          caseStatusStyles[item.status as CaseStatusValue] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {caseStatusLabels[item.status as CaseStatusValue] ??
                          item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-blue-600 whitespace-nowrap">
                      <button
                        className="font-medium hover:underline"
                        type="button"
                        onClick={() => navigate(`/cases/${item.id}`)}
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>
          Showing {filteredCases.length} of {totalCount} cases
        </span>
        <button
          type="button"
          className="rounded-lg border border-slate-200 px-3 py-1 hover:bg-slate-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-slate-300"
          onClick={handleNextPage}
          disabled={!hasNext || showLoading}
        >
          Next
        </button>
      </div>
    </div>
  );
}
