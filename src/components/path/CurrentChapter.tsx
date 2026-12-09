import type { Chapter } from "@/lib/units/chapters";
import ChapterPath from "./ChapterPath";

interface CurrentChapterProps {
  chapter: Chapter;
  chapterCount: number;
  completedIds: ReadonlySet<string>;
  nextId: string | null;
}

/**
 * Today's slice of the learning path (PATH-001): only the chapter the
 * learner is in, instead of a wall of every unit.
 */
export default function CurrentChapter({ chapter, chapterCount, completedIds, nextId }: CurrentChapterProps) {
  const done = chapter.units.filter((unit) => completedIds.has(unit.id)).length;

  return (
    <section aria-labelledby="chapter-heading" className="mt-12 grid gap-x-8 gap-y-4 border-t-[3px] border-ink pt-6 lg:mt-16 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 id="chapter-heading" lang="es" className="font-display text-[clamp(2.4rem,6vw,3.75rem)] text-ink">
          {chapter.titleEs}
        </h2>
        <p className="mt-2 text-lg font-bold text-ink">{chapter.titleDe}</p>
        <p className="font-label mt-3 text-[0.75rem] text-stone-600">
          Kapitel {chapter.number} von {chapterCount} · {chapter.cefrLevel} ·{" "}
          {done === chapter.units.length ? "geschafft" : `${done} von ${chapter.units.length} geschafft`}
        </p>
      </div>
      <div className="lg:col-span-8">
        <ChapterPath chapter={chapter} completedIds={completedIds} nextId={nextId} />
      </div>
    </section>
  );
}
