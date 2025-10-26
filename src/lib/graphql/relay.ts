export type PageInfo = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string | null;
  endCursor?: string | null;
};

export type Edge<TNode> = {
  cursor: string;
  node: TNode;
};

export type Connection<TNode> = {
  edges: Array<Edge<TNode>>;
  pageInfo: PageInfo;
  totalCount: number;
};
