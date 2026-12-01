import { describe, expect, it } from "vitest";
import {
  INITIAL_STAT_POINTS,
  MAX_STAT_VALUE,
  MIN_STAT_VALUE,
  RACE_BASE_STATS,
  RACES,
  sumStats,
} from "../src";

describe("RACE_BASE_STATS", () => {
  it.each(RACES)("%s starts with exactly the stat budget, every stat within bounds", (race) => {
    const stats = RACE_BASE_STATS[race];
    expect(sumStats(stats)).toBe(INITIAL_STAT_POINTS);
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(MIN_STAT_VALUE);
      expect(value).toBeLessThanOrEqual(MAX_STAT_VALUE);
    }
  });
});
