import { describe, expect, it } from "vitest";
import { formatNextDue } from "../next-due";

const HOUR = 3_600_000;
const NOW = Date.UTC(2026, 11, 8, 10, 0, 0); // Tuesday, 8 December 2026

describe("formatNextDue", () => {
  it("says „in weniger als einer Stunde“ up to one hour", () => {
    expect(formatNextDue(NOW + 30 * 60_000, NOW)).toBe("in weniger als einer Stunde");
    expect(formatNextDue(NOW + HOUR, NOW)).toBe("in weniger als einer Stunde");
  });

  it("rounds to whole hours within a day", () => {
    expect(formatNextDue(NOW + 1.4 * HOUR, NOW)).toBe("in etwa einer Stunde");
    expect(formatNextDue(NOW + 5 * HOUR, NOW)).toBe("in etwa 5 Stunden");
  });

  it("names weekday and date from one day on", () => {
    expect(formatNextDue(NOW + 24 * HOUR, NOW, "UTC")).toBe("am Mittwoch, 9. Dezember");
  });
});
