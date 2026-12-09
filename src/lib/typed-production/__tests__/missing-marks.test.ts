import { describe, expect, it } from "vitest";
import { missingMarks } from "../missing-marks";

describe("missingMarks (INP-001)", () => {
  it("points at the missing accent in Berlín", () => {
    expect(missingMarks("Vivo en Berlin", "Vivo en Berlín.")).toEqual({
      segments: [
        { text: "Vivo en Berl", missing: false },
        { text: "í", missing: true },
        { text: "n.", missing: false },
      ],
      words: ["Berlín"],
    });
  });

  it("marks ñ and several words, but not words typed correctly", () => {
    const result = missingMarks("Que bien, España y Espana", "¡Qué bien! Vivo en España.");
    expect(result.words).toEqual(["Qué"]);
    expect(missingMarks("vivo en espana", "Vivo en España.").words).toEqual(["España"]);
  });

  it("returns the whole text unmarked when nothing is missing", () => {
    expect(missingMarks("vivo en berlín", "Vivo en Berlín.")).toEqual({
      segments: [{ text: "Vivo en Berlín.", missing: false }],
      words: [],
    });
  });
});
