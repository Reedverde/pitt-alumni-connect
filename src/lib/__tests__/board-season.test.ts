import { describe, expect, it } from "vitest";
import { boardPersonForSeason } from "../board-status";
import type { BoardPerson } from "../board.functions";

const coach: BoardPerson = {
  id: "test", first_name: "Test", last_name: "Coach", played_as: null,
  deceased: false, board_year: 0, board_division: null, team_label: null,
  is_current: false, is_coach: true, divisions: [], state: "going",
};

describe("off-season board colors", () => {
  it("shows past going coaches as claimed, not attending", () => {
    expect(boardPersonForSeason(coach, false).state).toBe("claimed");
  });
  it("shows past maybe players as claimed", () => {
    expect(boardPersonForSeason({ ...coach, is_coach: false, state: "maybe" }, false).state).toBe("claimed");
  });
  it("preserves current attendance when an edition is live", () => {
    expect(boardPersonForSeason(coach, true).state).toBe("going");
  });
});
