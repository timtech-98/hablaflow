"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Heute" },
  { href: "/units", label: "Einheiten" },
  { href: "/review", label: "Wiederholen" },
] as const;

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Global ink bar: wordmark plus the three places of the one learning path (FLOW-001). */
export default function AppHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="z-30 bg-ink text-white sm:sticky sm:top-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 sm:h-14 sm:flex-row sm:items-center sm:gap-8 sm:px-6">
        <Link
          href="/"
          className="font-display inline-flex min-h-11 shrink-0 items-center self-start text-[1.65rem] tracking-tight text-white sm:self-auto"
          aria-label="HablaFlow – zur Startseite"
        >
          Habla<span className="text-amarillo">Flow</span>
        </Link>
        <nav
          aria-label="Hauptnavigation"
          className="grid grid-cols-3 border-t border-white/15 pb-1 sm:ml-auto sm:flex sm:border-0 sm:pb-0"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-label relative inline-flex min-h-11 items-center justify-center px-2.5 text-[0.74rem] transition-colors sm:text-[0.78rem] ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1 h-[3px] bg-amarillo"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
