import { Archivo } from "next/font/google";
import AppHeader from "@/components/shell/AppHeader";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata = {
  title: "HablaFlow",
  description: "Spanisch lernen durch aktive Produktion",
};

/*
 * Direction contract (UI-003), kept in the emitted markup below.
 */
const DIRECTION_CONTRACT = `<!--
THESIS: Every unit is a scene with its own poster; the learner plays their way into Spanish scene by scene. Refuses rounded cards on gray with one action color.
OWN-WORLD: full-strength poster fields (fucsia, amarillo, cobalto, naranja, violeta, verde), ink-black type and controls, white paper sheets for learning content, Archivo at width 62 / weight 900 for display, square corners, hard paste-up shadow, rubber stamp HECHO.
STORY: The learner sees the next scene, what is due today, and how many posters on the wall are stamped.
FIRST VIEWPORT: Today desktop - left 8/12 next-unit poster with huge Spanish title and "Einheit starten"; right 4/12 Heute panel; below the poster wall.
FORM: grounded candidate 4 of 7 (Cartel de la Movida); seed key 6d69ecdf.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
