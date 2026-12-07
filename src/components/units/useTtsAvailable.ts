"use client";

import { useCallback, useEffect, useState } from "react";
import { checkTtsAvailability } from "@/lib/listening/tts";

/** null until checked on the client; true only when a Spanish voice exists. */
export function useTtsAvailable(): boolean | null {
  const [ttsOk, setTtsOk] = useState<boolean | null>(null);

  const refresh = useCallback(() => {
    const { available, hasSpanishVoice } = checkTtsAvailability();
    setTtsOk(available && hasSpanishVoice);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- speech voices are only readable after mount
    refresh();
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    synth?.addEventListener?.("voiceschanged", refresh);
    return () => {
      synth?.removeEventListener?.("voiceschanged", refresh);
      synth?.cancel?.();
    };
  }, [refresh]);

  return ttsOk;
}
