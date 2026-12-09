import type { SeasonPhase } from "./edition-format";

/** Until a published weekend is upcoming or underway, a claim ends without an RSVP prompt. */
export function claimStepAfterFacts(phase: SeasonPhase | undefined): "rsvp" | "stamp" {
  return phase === "upcoming" || phase === "in_progress" ? "rsvp" : "stamp";
}