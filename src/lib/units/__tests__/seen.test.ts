import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadSeen, recordSeen } from "../seen";

const KEY = "hablaflow:unit-seen:v1";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("unit seen counter (ADR-013)", () => {
  it("starts empty and counts each recorded item", () => {
    expect(loadSeen()).toEqual({});
    recordSeen("u01-p1-d1");
    recordSeen("u01-p1-d1");
    recordSeen("u01-f-d6");
    expect(loadSeen()).toEqual({ "u01-p1-d1": 2, "u01-f-d6": 1 });
    expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual({
      version: 1,
      counts: { "u01-p1-d1": 2, "u01-f-d6": 1 },
    });
  });

  it("treats corrupt or foreign data as empty", () => {
    for (const raw of ["{", "null", "[]", '{"version":2,"counts":{"a":1}}', '{"version":1,"counts":[1]}']) {
      localStorage.setItem(KEY, raw);
      expect(loadSeen(), raw).toEqual({});
    }
    localStorage.setItem(KEY, '{"version":1,"counts":{"a":1,"b":"x","c":-1}}');
    expect(loadSeen()).toEqual({ a: 1 });
  });

  it("ignores storage errors when recording", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    expect(() => recordSeen("u01-p1-d1")).not.toThrow();
  });
});
