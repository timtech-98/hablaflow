import { afterEach, describe, expect, it, vi } from "vitest";
import { isRecordingSupported, startRecording } from "../recording";

class FakeMediaRecorder {
  static last: FakeMediaRecorder;
  state: "inactive" | "recording" = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((e: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(public stream: unknown) {
    FakeMediaRecorder.last = this;
  }
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob(["abc"]) });
    this.onstop?.();
  }
}

function install() {
  const track = { stop: vi.fn() };
  const getUserMedia = vi.fn().mockResolvedValue({ getTracks: () => [track] });
  vi.stubGlobal("MediaRecorder", FakeMediaRecorder);
  Object.defineProperty(navigator, "mediaDevices", {
    value: { getUserMedia },
    configurable: true,
  });
  return { track, getUserMedia };
}

afterEach(() => {
  vi.unstubAllGlobals();
  Object.defineProperty(navigator, "mediaDevices", { value: undefined, configurable: true });
});

describe("local recording wrapper", () => {
  it("reports support only with MediaRecorder and getUserMedia", () => {
    expect(isRecordingSupported()).toBe(false);
    install();
    expect(isRecordingSupported()).toBe(true);
  });

  it("records, resolves a Blob on stop and releases the microphone", async () => {
    const { track, getUserMedia } = install();
    const session = await startRecording();
    expect(getUserMedia).toHaveBeenCalledWith({ audio: true });
    expect(FakeMediaRecorder.last.state).toBe("recording");
    const blob = await session.stop();
    expect(blob.size).toBe(3);
    expect(blob.type).toBe("audio/webm");
    expect(track.stop).toHaveBeenCalled();
  });

  it("cancel releases the microphone without producing audio", async () => {
    const { track } = install();
    const session = await startRecording();
    session.cancel();
    expect(FakeMediaRecorder.last.state).toBe("inactive");
    expect(track.stop).toHaveBeenCalled();
  });

  it("a mid-recording recorder error releases the microphone", async () => {
    const { track } = install();
    await startRecording();
    FakeMediaRecorder.last.onerror?.();
    expect(track.stop).toHaveBeenCalled();
  });

  it("rejects when microphone access is denied", async () => {
    const { getUserMedia } = install();
    getUserMedia.mockRejectedValue(new Error("denied"));
    await expect(startRecording()).rejects.toThrow("denied");
  });
});
