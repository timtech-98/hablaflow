import Link from "next/link";

export default function UnitNotFound() {
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-col items-center justify-center bg-ground px-4">
      <main className="w-full max-w-md text-center">
        <div className="bg-white p-8 shadow-sheet">
          <h1 className="text-lg font-semibold text-stone-900">
            Diese Einheit gibt es nicht.
          </h1>
          <Link
            href="/units"
            className="btn-primary mt-6 inline-flex min-h-12 w-full items-center justify-center"
          >
            Zu den Lerneinheiten
          </Link>
        </div>
      </main>
    </div>
  );
}
