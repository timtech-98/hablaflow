import { describe, expect, it } from "vitest";
import { useRef, useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SpanishKeys, { SPANISH_KEYS } from "@/components/SpanishKeys";

function Harness() {
  const ref = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  return (
    <>
      <label htmlFor="answer">Antwort</label>
      <input id="answer" ref={ref} value={value} onChange={(e) => setValue(e.target.value)} />
      <SpanishKeys inputRef={ref} onChange={setValue} />
    </>
  );
}

describe("SpanishKeys (INP-001)", () => {
  it("offers á é í ó ú ñ ¿ ¡ with accessible names", () => {
    render(<Harness />);
    expect(screen.getByRole("group", { name: "Spanische Zeichen" })).toBeInTheDocument();
    for (const char of SPANISH_KEYS) {
      expect(screen.getByRole("button", { name: `${char} einfügen` })).toBeInTheDocument();
    }
  });

  it("inserts at the cursor and keeps the focus in the input", async () => {
    render(<Harness />);
    const input = screen.getByLabelText<HTMLInputElement>("Antwort");
    await userEvent.type(input, "Espaa");
    input.setSelectionRange(4, 4);
    await userEvent.click(screen.getByRole("button", { name: "ñ einfügen" }));
    expect(input).toHaveValue("España");
    await waitFor(() => expect(input).toHaveFocus());
    await waitFor(() => expect(input.selectionStart).toBe(5));
  });

  it("starts a question with ¿ in an empty input", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "¿ einfügen" }));
    expect(screen.getByLabelText("Antwort")).toHaveValue("¿");
  });
});
