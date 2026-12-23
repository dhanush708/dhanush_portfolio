import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { projects, github, linkedin, resume, number } from "./projects";

type Item = { label: string; hint: string; to?: string; href?: string };
const items: Item[] = [
  { label: "Home", hint: "Page", to: "/" },
  { label: "All work", hint: "Page", to: "/work" },
  { label: "About", hint: "Page", to: "/about" },
  { label: "Experience", hint: "Page", to: "/experience" },
  ...projects.map((p, i) => ({
    label: p.name,
    hint: number(i) + " · " + p.area,
    to: "/projects/" + p.slug,
  })),
  { label: "Resume (PDF)", hint: "Opens in new tab", href: resume },
  { label: "GitHub", hint: "github.com/dhanush708", href: github },
  { label: "LinkedIn", hint: "External", href: linkedin },
];

export default function Palette({ open, close }: { open: boolean; close: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((it) => (it.label + " " + it.hint).toLowerCase().includes(q)) : items;
  }, [query]);
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const t = setTimeout(() => input.current?.focus(), 10);
    return () => clearTimeout(t);
  }, [open]);
  useEffect(() => setActive(0), [query]);
  if (!open) return null;
  function choose(it?: Item) {
    if (!it) return;
    close();
    if (it.to) navigate(it.to);
    else window.open(it.href, "_blank", "noopener");
  }
  return (
    <div
      className="palette"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onMouseDown={close}
    >
      <div className="paletteBox" onMouseDown={(e) => e.stopPropagation()}>
        <label className="paletteInput">
          <Search size={19} />
          <input
            ref={input}
            value={query}
            placeholder="Jump to a project, page or link…"
            aria-label="Search"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              }
              if (e.key === "Enter") choose(results[active]);
            }}
          />
          <kbd>Esc</kbd>
        </label>
        <ul role="listbox">
          {results.map((it, i) => (
            <li key={it.label} role="option" aria-selected={i === active}>
              <button onMouseEnter={() => setActive(i)} onClick={() => choose(it)}>
                <span>{it.label}</span>
                <small>{it.hint}</small>
                {it.href ? <ArrowUpRight size={16} /> : <CornerDownLeft size={16} />}
              </button>
            </li>
          ))}
          {!results.length && <li className="empty">No matches for “{query}”</li>}
        </ul>
      </div>
    </div>
  );
}
