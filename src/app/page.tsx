import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4">
      <main className="w-full max-w-md text-center">
        <h1 className="text-3xl font-semibold text-stone-900">HablaFlow</h1>
        <p className="mt-2 text-stone-500">
          Spanisch lernen durch aktive Produktion
        </p>
        <Link
          href="/review"
          className="mt-8 inline-block rounded-xl bg-amber-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
        >
          Üben starten
        </Link>
      </main>
    </div>
  );
}
