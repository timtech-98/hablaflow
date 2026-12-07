import type { Viewport } from "next";

// Keep the layout viewport above the mobile soft keyboard so the input and
// primary action stay reachable while typing.
export const viewport: Viewport = {
  interactiveWidget: "resizes-content",
};

export default function WriteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
