import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  SpeechInputError,
  isSpeechRecognitionSupported,
  startRecognition,
} from "../speech-recognition";
import { FakeRecognition } from "@/__tests__/helpers/fake-recognition";

beforeEach(() => FakeRecognition.install());
afterEach(() => FakeRecognition.uninstall());

describe("speech recognition wrapper", () => {
  it("reports support only when a constructor exists (incl. webkit prefix)", () => {
    expect(isSpeechRecognitionSupported()).toBe(true);
    FakeRecognition.uninstall();
    expect(isSpeechRecognitionSupported()).toBe(false);
    (window as unknown as { webkitSpeechRecognition: unknown }).webkitSpeechRecognition =
      FakeRecognition;
    expect(isSpeechRecognitionSupported()).toBe(true);
  });

  it("configures es-ES (ADR-010), final results, 3 alternatives and resolves all alternatives", async () => {
    const session = startRecognition();
    const rec = FakeRecognition.last;
    expect(rec.started).toBe(true);
    expect(rec.lang).toBe("es-ES");
    expect(rec.interimResults).toBe(false);
    expect(rec.maxAlternatives).toBe(3);
    rec.emitResult(["me llamo ana", " me llamo Anna ", ""]);
    await expect(session.result).resolves.toEqual(["me llamo ana", "me llamo Anna"]);
  });

  it("maps errors and an empty end to error kinds", async () => {
    const noSpeech = startRecognition();
    FakeRecognition.last.emitError("no-speech");
    await expect(noSpeech.result).rejects.toMatchObject({ kind: "no-speech" });

    const denied = startRecognition();
    FakeRecognition.last.emitError("not-allowed");
    await expect(denied.result).rejects.toMatchObject({ kind: "not-allowed" });

    const service = startRecognition();
    FakeRecognition.last.emitError("service-not-allowed");
    await expect(service.result).rejects.toMatchObject({ kind: "not-allowed" });

    const other = startRecognition();
    FakeRecognition.last.emitError("network");
    await expect(other.result).rejects.toBeInstanceOf(SpeechInputError);
    await expect(other.result).rejects.toMatchObject({ kind: "other" });

    const silent = startRecognition();
    FakeRecognition.last.onend?.();
    await expect(silent.result).rejects.toMatchObject({ kind: "no-speech" });
  });

  it("rejects with kind other when unsupported", async () => {
    FakeRecognition.uninstall();
    await expect(startRecognition().result).rejects.toMatchObject({ kind: "other" });
  });
});
