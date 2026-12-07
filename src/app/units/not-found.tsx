import Link from "next/link";

export default function UnitNotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4">
      <main className="w-full max-w-md text-center">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-lg font-semibold text-stone-900">
            Diese Einheit gibt es nicht.
          </h1>
          <Link
            href="/units"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-amber-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
          >
            Zu den Lerneinheiten
          </Link>
        </div>
      </main>
    </div>
  );
}
