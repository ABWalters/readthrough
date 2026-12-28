import { describe, expect, it } from "vitest";
import { countLine, scopeTitle, statusLine } from "./inbox-header.ts";

const base = { open: 24, inScope: 24, matching: 24, query: "", repos: [] as string[] };

describe("scopeTitle", () => {
  it("names the one repository without its owner", () => {
    expect(scopeTitle(["acme/tools"])).toBe("tools");
  });

  it("adds how many more repositories are chosen", () => {
    expect(scopeTitle(["acme/tools", "acme/docs", "acme/api"])).toBe("tools +2");
  });

  it("reads All repos when none is chosen", () => {
    expect(scopeTitle([])).toBe("All repos");
  });
});

describe("statusLine", () => {
  const idle = { busy: false, failed: false, updated: "2h ago" };

  it("shows no time while a loaded list is shown", () => {
    expect(statusLine(idle)).toBe("");
  });

  it("says a load is running", () => {
    expect(statusLine({ ...idle, busy: true })).toBe("refreshing…");
  });

  it("says a refresh failed, with when the list on screen was updated", () => {
    expect(statusLine({ ...idle, failed: true })).toBe("refresh failed, updated 2h ago");
    expect(statusLine({ ...idle, failed: true, updated: "" })).toBe("refresh failed");
  });
});

describe("countLine", () => {
  it("counts every open pull request when nothing narrows the list", () => {
    expect(countLine(base)).toBe("24 open");
  });

  it("shows the chosen repositories' share of the open pull requests", () => {
    expect(countLine({ ...base, inScope: 13, matching: 13, repos: ["acme/tools"] })).toBe("13 of 24 open");
  });

  it("shows the search matches within the chosen repositories", () => {
    expect(
      countLine({ ...base, inScope: 13, matching: 4, query: " cache ", repos: ["acme/tools"] }),
    ).toBe("4 of 13 match");
  });

  it("ignores blank search text", () => {
    expect(countLine({ ...base, query: "   " })).toBe("24 open");
  });
});
