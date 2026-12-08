"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isRecordingSupported, startRecording, type RecordingSession } from "@/lib/units/recording";

export type RecorderState = "starting" | "recording";

/**
 * Local recordings keyed by row (ADR-007 §3): one microphone session at a
 * time, the newest recording per key replaces the older one, object URLs
 * are released on unmount. Used by „Flüssig sprechen“ and „Frei sprechen“.
 */
export function useRecorder(onBeforeRecord?: () => void) {
  const [canRecord, setCanRecord] = useState<boolean | null>(null);
  const [active, setActive] = useState<{ key: number; state: RecorderState } | null>(null);
  const [recordings, setRecordings] = useState<Record<number, string>>({});
  const [playError, setPlayError] = useState(false);

  const session = useRef<RecordingSession | null>(null);
  const urls = useRef<Record<number, string>>({});
  const player = useRef<HTMLAudioElement | null>(null);
  const mounted = useRef(true);
  const attempt = useRef(0);
  const beforeRecord = useRef(onBeforeRecord);

  useEffect(() => {
    beforeRecord.current = onBeforeRecord;
  }, [onBeforeRecord]);

  useEffect(() => {
    mounted.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser APIs are only readable after mount
    setCanRecord(isRecordingSupported());
    const allUrls = urls.current;
    return () => {
      mounted.current = false;
      attempt.current += 1;
      session.current?.cancel();
      session.current = null;
      player.current?.pause();
      player.current = null;
      Object.values(allUrls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const begin = useCallback(async (key: number) => {
    beforeRecord.current?.();
    window.speechSynthesis?.cancel?.();
    player.current?.pause();
    const id = ++attempt.current;
    setActive({ key, state: "starting" });
    try {
      const started = await startRecording();
      if (!mounted.current || attempt.current !== id) {
        started.cancel();
        return;
      }
      session.current = started;
      setActive({ key, state: "recording" });
    } catch {
      if (!mounted.current || attempt.current !== id) return;
      setActive(null);
      setCanRecord(false);
    }
  }, []);

  const end = useCallback(async (key: number) => {
    const current = session.current;
    if (!current) return;
    session.current = null;
    try {
      const blob = await current.stop();
      if (!mounted.current) return;
      const previous = urls.current[key];
      if (previous) URL.revokeObjectURL(previous);
      const url = URL.createObjectURL(blob);
      urls.current[key] = url;
      setRecordings((all) => ({ ...all, [key]: url }));
    } catch {
      if (!mounted.current) return;
      setCanRecord(false);
    } finally {
      if (mounted.current) setActive(null);
    }
  }, []);

  const play = useCallback((key: number) => {
    const url = urls.current[key];
    if (!url) return;
    setPlayError(false);
    window.speechSynthesis?.cancel?.();
    player.current?.pause();
    const audio = new Audio(url);
    player.current = audio;
    audio.play()?.catch?.(() => setPlayError(true));
  }, []);

  const stopPlayback = useCallback(() => {
    player.current?.pause();
  }, []);

  return { canRecord, active, recordings, playError, begin, end, play, stopPlayback };
}
