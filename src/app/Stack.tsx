import type { PointerEvent } from "react";

// Pointer position tilts the layered runtime model through CSS variables.
function tilt(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
}
function settle(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tx", "0");
  e.currentTarget.style.setProperty("--ty", "0");
}

export default function Stack({ active, labels }: { active: number; labels?: string[] }) {
  return (
    <div className="stack" aria-hidden="true" onPointerMove={tilt} onPointerLeave={settle}>
      <div>
        {Array.from({ length: 8 }, (_, i) => (
          <i
            className={i === active ? "lit" : ""}
            key={i}
            style={{ transform: `translateZ(${(3.5 - i) * 17 + (i === active ? 5 : 0)}cqw)` }}
          >
            {labels && <em>{labels[i]}</em>}
          </i>
        ))}
      </div>
    </div>
  );
}
