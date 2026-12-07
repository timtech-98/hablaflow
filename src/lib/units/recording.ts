/**
 * Local shadowing recording (ADR-007 §3): MediaRecorder + getUserMedia only.
 * Nothing leaves the browser; the caller owns the resulting Blob.
 */

export function isRecordingSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.MediaRecorder !== "undefined" &&
    typeof navigator !== "undefined" &&
    typeof navigator.mediaDevices?.getUserMedia === "function"
  );
}

export interface RecordingSession {
  /** Stops recording, releases the microphone and resolves with the audio. */
  stop: () => Promise<Blob>;
  /** Stops recording and releases the microphone without producing audio. */
  cancel: () => void;
}

/** Ask for the microphone and start recording. Rejects if access fails. */
export async function startRecording(): Promise<RecordingSession> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const releaseMicrophone = () => stream.getTracks().forEach((track) => track.stop());

  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(stream);
  } catch (error) {
    releaseMicrophone();
    throw error;
  }
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event: BlobEvent) => {
    if (event.data && event.data.size > 0) chunks.push(event.data);
  };
  recorder.onerror = releaseMicrophone;
  recorder.start();

  return {
    stop: () =>
      new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          releaseMicrophone();
          resolve(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
        };
        recorder.onerror = () => {
          releaseMicrophone();
          reject(new Error("Recording failed"));
        };
        if (recorder.state === "inactive") {
          releaseMicrophone();
          resolve(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
          return;
        }
        recorder.stop();
      }),
    cancel: () => {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      if (recorder.state !== "inactive") recorder.stop();
      releaseMicrophone();
    },
  };
}
