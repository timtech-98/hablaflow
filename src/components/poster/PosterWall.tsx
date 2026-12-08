import Link from "next/link";
import type { LearningUnit } from "@/lib/units/types";
import { sceneColors, sceneNumber } from "./scene";
import Stamp from "./Stamp";

interface PosterWallProps {
  units: readonly LearningUnit[];
  completedIds: ReadonlySet<string>;
  nextId: string | null;
}

/**
 * Today's progress view: one poster per unit. Stamped posters are done, the
 * next one is fully printed, later ones are still blank sheets with a color
 * strip — so progress reads as a wall filling up (UI-003).
 */
export default function PosterWall({ units, completedIds, nextId }: PosterWallProps) {
  const doneCount = units.filter((unit) => completedIds.has(unit.id)).length;

  return (
    <section aria-labelledby="wall-heading" className="mt-12 lg:mt-16">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id="wall-heading" className="font-display text-4xl text-ink sm:text-5xl">
          Deine Plakatwand
        </h2>
        <p className="font-label text-sm text-stone-600">
          {doneCount} von {units.length} Einheiten geschafft
        </p>
      </div>
      <div aria-hidden="true" className="mt-4 flex gap-1.5">
        {units.map((unit, index) => (
          <span
            key={unit.id}
            className={`h-2 flex-1 ${completedIds.has(unit.id) ? sceneColors(index).bg : "bg-stone-300"}`}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
        {units.map((unit, index) => {
          const colors = sceneColors(index);
          const done = completedIds.has(unit.id);
          const isNext = unit.id === nextId;
          const printed = done || isNext;
          return (
            <Link
              key={unit.id}
              href={`/units/${unit.id}`}
              className={`group relative flex aspect-[3/4] flex-col justify-between overflow-hidden p-4 transition-transform duration-200 ease-out hover:-translate-y-1 hover:-rotate-1 ${
                printed
                  ? `${colors.bg} ${colors.fg} shadow-paste`
                  : "border-2 border-dashed border-stone-400 bg-paper text-ink"
              }`}
            >
              {!printed && <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-2 ${colors.bg}`} />}
              <span className="flex items-start justify-between gap-2">
                <span className="font-display text-3xl">{sceneNumber(index)}</span>
                {isNext && !done && (
                  <span className="font-label bg-ink px-1.5 py-0.5 text-[0.7rem] text-white">
                    Jetzt dran
                  </span>
                )}
              </span>
              <span>
                <span lang="es" className="font-display block text-[1.45rem] leading-[1] [overflow-wrap:break-word] [hyphens:manual]">
                  {unit.titleEs}
                </span>
                <span className={`mt-1.5 block text-sm font-medium ${printed ? colors.fgMuted : "text-stone-600"}`}>
                  {unit.titleDe}
                  {done && <span className="sr-only"> – geschafft</span>}
                </span>
              </span>
              {done && (
                <span className="absolute top-10 right-2">
                  <Stamp cut={colors.hex} />
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
