// The words in the inbox header: the title names the repository scope, and the line below counts.

// "acme/tools" reads as "tools". Two or more repos read as "tools +1", and none as "All repos".
export function scopeTitle(repos: readonly string[]): string {
  if (repos.length === 0) return "All repos";
  const name = repos[0]!.split("/")[1] ?? repos[0]!;
  return repos.length > 1 ? `${name} +${repos.length - 1}` : name;
}

export interface Counts {
  // Every open pull request.
  readonly open: number;
  // Open pull requests in the chosen repositories. Equals `open` when none is chosen.
  readonly inScope: number;
  // Those that also match the search text. Equals `inScope` when there is no search text.
  readonly matching: number;
  readonly query: string;
  readonly repos: readonly string[];
}

// The status line under the title. A list that has loaded shows no time: it says only that a load
// is running, or that a refresh failed and when the list on screen was last updated ("2h ago").
export function statusLine(state: {
  readonly busy: boolean;
  readonly failed: boolean;
  readonly updated: string;
}): string {
  if (state.busy) return "refreshing…";
  if (state.failed) return state.updated ? `refresh failed, updated ${state.updated}` : "refresh failed";
  return "";
}

// "24 open", "13 of 86 open" with a repository chosen, and "4 of 13 match" with search text.
export function countLine(counts: Counts): string {
  if (counts.query.trim() !== "") return `${counts.matching} of ${counts.inScope} match`;
  if (counts.repos.length > 0) return `${counts.inScope} of ${counts.open} open`;
  return `${counts.open} open`;
}
