import { describe, expect, it } from "vitest";
import { claimStepAfterFacts } from "../claim-flow";

describe("claim-only off-season", () => {
  it("finishes a claim without offering a past-weekend RSVP", () => {
    expect(claimStepAfterFacts("off_season")).toBe("stamp");
  });
  it("does not offer an RSVP before edition context is known", () => {
    expect(claimStepAfterFacts(undefined)).toBe("stamp");
  });
  it("preserves the invitation for a published upcoming weekend", () => {
    expect(claimStepAfterFacts("upcoming")).toBe("rsvp");
  });
  it("preserves the invitation during the weekend", () => {
    expect(claimStepAfterFacts("in_progress")).toBe("rsvp");
  });
});