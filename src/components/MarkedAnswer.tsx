import type { MarkSegment } from "@/lib/typed-production/missing-marks";

/** Accepted answer with the letters the learner left out set off (INP-001). */
export default function MarkedAnswer({ segments }: { segments: MarkSegment[] }) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.missing ? (
          <mark
            key={index}
            className="bg-amarillo/60 text-inherit underline decoration-fucsia decoration-2 underline-offset-4"
          >
            {segment.text}
          </mark>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
