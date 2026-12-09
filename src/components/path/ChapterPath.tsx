"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/lib/units/chapters";
import { sceneColors, sceneNumber } from "@/components/poster/scene";
import Stamp from "@/components/poster/Stamp";

interface ChapterPathProps {
  chapter: Chapter;
  completedIds: ReadonlySet<string>;
  nextId: string | null;
  /** Expand the next station with its goal and a start label (only one per page). */
  expandNext?: boolean;
  /** Draw a lead-in line from the top edge (the path continues from the chapter before). */
  leadIn?: boolean;
  /** Whether the station right before this chapter is completed (styles the lead-in). */
  leadInDone?: boolean;
}

/**
 * Horizontal position of a station inside the lane, 0 (left) … 1 (right).
 * A slow wave over the global index, so the path keeps its swing across
 * chapter breaks (PATH-001).
 */
export function lanePosition(globalIndex: number): number {
  return 0.5 - 0.45 * Math.cos((globalIndex * Math.PI) / 3);
}

/** Station title without the „Repaso · “ prefix; the repaso is labelled separately. */
function stationTitle(titleEs: string): string {
  return titleEs.replace(/^Repaso · /, "");
}

/** German subtitle without „Wiederholung: “; the repaso label says it already. */
function stationSubtitle(titleDe: string): string {
  return titleDe.replace(/^Wiederholung: /, "");
}

const TILT = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];

/**
 * One chapter of the learning path: stations as small posters that wind
 * through a lane on the left, titles in a calm column on the right. The line
 * between stations is solid ink once the station before is done and dashed
 * ahead (DESIGN.md: dashed = not yet printed). Every station is a link;
 * nothing is locked.
 */
export default function ChapterPath({
  chapter,
  completedIds,
  nextId,
  expandNext = false,
  leadIn = false,
  leadInDone = false,
}: ChapterPathProps) {
  // Minimum row heights in row units; the expanded next station takes two.
  // Rows grow with their text, so the line is drawn from measured centers.
  const rows = chapter.units.map((unit) => (expandNext && unit.id === nextId ? 2 : 1));
  const xs = chapter.units.map((_, i) => lanePosition(chapter.startIndex + i) * 100);
  const listRef = useRef<HTMLOListElement>(null);
  const [layout, setLayout] = useState<{ centers: number[]; height: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (list == null || typeof ResizeObserver === "undefined") return;
    // The observer also fires once right after observe(), which does the first measurement.
    const observer = new ResizeObserver(() => {
      const items = Array.from(list.children) as HTMLElement[];
      setLayout({
        centers: items.map((item) => item.offsetTop + item.offsetHeight / 2),
        height: list.offsetHeight,
      });
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const segments =
    layout === null
      ? []
      : chapter.units.slice(1).map((unit, i) => {
          const [x1, y1, x2, y2] = [xs[i], layout.centers[i], xs[i + 1], layout.centers[i + 1]];
          const dy = (y2 - y1) / 2;
          return {
            key: unit.id,
            d: `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`,
            done: completedIds.has(chapter.units[i].id),
          };
        });
  if (leadIn && layout !== null) {
    segments.unshift({ key: "lead-in", d: `M ${xs[0]} 0 L ${xs[0]} ${layout.centers[0]}`, done: leadInDone });
  }

  return (
    <div className="relative [--lane:7.75rem] [--node:3.5rem] [--pad:2.25rem] [--row:6.5rem] min-[360px]:[--lane:8.75rem] sm:[--row:6rem] sm:[--lane:13rem] lg:[--lane:21rem] lg:[--node:4.75rem] lg:[--pad:3.25rem] lg:[--row:7.25rem]">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[var(--pad)] h-full w-[calc(var(--lane)-2*var(--pad))] overflow-visible"
        viewBox={`0 0 100 ${layout?.height ?? 100}`}
        preserveAspectRatio="none"
      >
        {segments.map((segment) => (
          <path
            key={segment.key}
            data-segment={segment.done ? "done" : "ahead"}
            d={segment.d}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className={segment.done ? "stroke-ink" : "stroke-stone-500"}
            strokeWidth={segment.done ? 4 : 2.5}
            strokeDasharray={segment.done ? undefined : "7 7"}
          />
        ))}
      </svg>

      <ol ref={listRef} className="relative">
        {chapter.units.map((unit, i) => {
          const index = chapter.startIndex + i;
          const colors = sceneColors(index);
          const done = completedIds.has(unit.id);
          const isNext = unit.id === nextId;
          const expanded = expandNext && isNext;
          const printed = done || isNext;
          const repaso = unit.kind === "repaso";

          return (
            <li key={unit.id} id={`station-${unit.id}`} className="flex" style={{ minHeight: `calc(var(--row) * ${rows[i]})` }}>
              <Link
                href={`/units/${unit.id}`}
                aria-current={isNext ? "step" : undefined}
                className="group relative flex flex-1 items-center gap-4 py-3 pl-[calc(var(--lane)+0.75rem)] sm:pl-[calc(var(--lane)+1.5rem)]"
              >
                {/* Station tile, positioned on the wave inside the lane */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `calc(var(--pad) + ${xs[i] / 100} * (var(--lane) - 2 * var(--pad)))` }}
                >
                  <span
                    className={`relative flex items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-1 ${
                      isNext ? "size-[calc(var(--node)*1.2)]" : "size-[var(--node)]"
                    } ${repaso ? "rotate-45" : TILT[index % TILT.length]} ${
                      printed
                        ? `${colors.bg} ${colors.fg} ${isNext ? "shadow-paste animate-paste" : "shadow-[3px_3px_0_0_rgb(20_20_20/0.9)]"}`
                        : "border-2 border-dashed border-stone-400 bg-paper text-ink"
                    }`}
                  >
                    {!printed && <span className={`absolute inset-x-0 top-0 h-1.5 ${colors.bg}`} />}
                    <span
                      className={`font-display leading-none ${repaso ? "-rotate-45" : ""} ${
                        isNext ? "text-[1.65rem] lg:text-[2.6rem]" : "text-[1.45rem] lg:text-[1.65rem]"
                      }`}
                    >
                      {sceneNumber(index)}
                    </span>
                  </span>
                  {done && (
                    <span className="absolute -right-5 -bottom-5">
                      <Stamp size="xs" cut={colors.hex} />
                    </span>
                  )}
                </span>

                {/* Label column */}
                <span className="min-w-0 flex-1">
                  <span className="sr-only">Einheit {index + 1}: </span>
                  {(isNext || repaso) && (
                    <span className="mb-1.5 flex flex-wrap gap-2">
                      {isNext && (
                        <span className="font-label bg-ink px-2 py-0.5 text-[0.7rem] text-white">Als Nächstes</span>
                      )}
                      {repaso && (
                        <span className="font-label border-2 border-ink px-1.5 py-px text-[0.7rem] text-ink">Repaso</span>
                      )}
                    </span>
                  )}
                  <span
                    lang="es"
                    className={`font-display leading-[1] text-ink [overflow-wrap:break-word] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 ${
                      expanded ? "block text-[1.65rem] sm:text-[2.6rem]" : "line-clamp-2 text-[1.45rem] lg:text-[1.65rem]"
                    }`}
                  >
                    {stationTitle(unit.titleEs)}
                  </span>
                  <span className="mt-1 line-clamp-2 text-sm leading-snug font-semibold text-stone-600">{stationSubtitle(unit.titleDe)}</span>
                  {done && <span className="sr-only">Erledigt</span>}
                  {expanded && (
                    <>
                      <span className="mt-2 line-clamp-3 max-w-md text-sm leading-relaxed text-stone-700">
                        {unit.goalDe}
                      </span>
                      <span className="btn-primary mt-3 whitespace-nowrap">Starten</span>
                    </>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
