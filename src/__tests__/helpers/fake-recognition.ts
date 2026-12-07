/** Controllable fake of window.SpeechRecognition for tests. */
export class FakeRecognition {
  static instances: FakeRecognition[] = [];
  lang = "";
  interimResults = true;
  maxAlternatives = 1;
  continuous = true;
  onresult: ((event: unknown) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  started = false;
  stopped = false;
  aborted = false;

  constructor() {
    FakeRecognition.instances.push(this);
  }
  start() {
    this.started = true;
  }
  stop() {
    this.stopped = true;
    this.onend?.();
  }
  abort() {
    this.aborted = true;
  }

  emitResult(alternatives: string[]) {
    this.onresult?.({
      results: {
        length: 1,
        0: Object.assign(
          alternatives.map((transcript) => ({ transcript })),
          {},
        ),
      },
    });
    this.onend?.();
  }
  emitError(error: string) {
    this.onerror?.({ error });
    this.onend?.();
  }

  static get last(): FakeRecognition {
    return FakeRecognition.instances[FakeRecognition.instances.length - 1];
  }
  static install() {
    FakeRecognition.instances = [];
    (window as unknown as { SpeechRecognition?: unknown }).SpeechRecognition = FakeRecognition;
  }
  static uninstall() {
    delete (window as unknown as { SpeechRecognition?: unknown }).SpeechRecognition;
    delete (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    FakeRecognition.instances = [];
  }
}
