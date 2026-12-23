import { useState } from "react";
type Point = [number, number, number];
export default function Mechanism() {
  const [angle, set] = useState(32),
    [turn, rotate] = useState(20),
    [fixed, toggle] = useState(false);
  const a = (angle * Math.PI) / 180,
    t = (turn * Math.PI) / 180;
  // Orthographic projection around the joint. The eccentric cam's upper tangent sets the moment arm.
  function project([x, y, z]: Point) {
    return [
      385 + x * Math.cos(t) + z * Math.sin(t),
      190 + y * 0.94 + 0.34 * (x * Math.sin(t) - z * Math.cos(t)),
    ];
  }
  const series = (count: number, f: (i: number) => Point) =>
    Array.from({ length: count }, (_, i) => project(f(i)))
      .map((p) => p.join(","))
      .join(" ");
  const cx = fixed ? 0 : 23 * Math.cos(a),
    cy = fixed ? 0 : -23 * Math.sin(a),
    arm = 63 - cy;
  const round = (x: number, y: number, r: number, z: number) =>
    series(81, (i) => [
      x + r * Math.cos((i * Math.PI) / 40),
      y + r * Math.sin((i * Math.PI) / 40),
      z,
    ]);
  const springEnd = -110 + angle * 0.65 + cx;
  return (
    <>
      <div className="tabs">
        {["Variable radius", "Fixed radius"].map((s, i) => (
          <button key={s} aria-pressed={fixed === !!i} onClick={() => toggle(!!i)}>
            {s}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 720 370"
        role="img"
        aria-label="Oblique view of a spring and tendon driving a finger joint"
      >
        <g strokeLinecap="round" fill="none">
          {[-24, 24].map((z) => (
            <g key={z}>
              <polyline
                points={series(2, (i) => [-280 * i, 0, z - 45])}
                stroke="#596877"
                strokeWidth="39"
              />
              <polyline
                points={series(2, (i) => [200 * i * Math.cos(a), 200 * i * Math.sin(a), z - 45])}
                stroke="#a8bdc9"
                strokeWidth="48"
              />
            </g>
          ))}
        </g>
        {Array.from({ length: 19 }, (_, i) => (
          <polygon
            key={i}
            points={round(cx, cy, 63, i * 2 - 12)}
            fill={i === 18 ? "#293843" : "#657380"}
            stroke={i === 18 ? "#eaf9ff" : "#768895"}
          />
        ))}
        <polyline
          points={series(301, (i) => [
            -280 + ((springEnd + 280) * i) / 300,
            -arm + 13 * Math.cos(i * 0.25),
            24 + 13 * Math.sin(i * 0.25),
          ])}
          fill="none"
          stroke="#d1e1ef"
          strokeWidth="4"
        />
        <polyline
          points={series(42, (i) =>
            i === 0
              ? [springEnd, -arm, 24]
              : [cx + 63 * Math.sin((i - 1) * 0.06), cy - 63 * Math.cos((i - 1) * 0.06), 24],
          )}
          fill="none"
          stroke="coral"
          strokeWidth="5"
        />
        <polyline
          points={series(2, (i) => [0, -arm * i, 24])}
          stroke="#fff"
          strokeDasharray="6"
          strokeWidth="3"
        />
        <polygon points={round(0, 0, 12, 25)} fill="silver" />
        <polygon points={round(0, 0, 6, 26)} fill="#10151b" />
        <g fontSize="19" fill="white">
          <text x="75" y="36">
            01 Spring
          </text>
          <text x="291" y="36" fill="coral">
            02 Tendon
          </text>
          <text x="490" y="110">
            03 Cam
          </text>
        </g>
      </svg>
      <label>
        Joint flexion · {angle}°
        <input type="range" max="70" value={angle} onChange={(e) => set(+e.target.value)} />
      </label>
      <label>
        Rotate view · {turn}°
        <input
          type="range"
          min="-65"
          max="65"
          value={turn}
          onChange={(e) => rotate(+e.target.value)}
        />
      </label>
      <p>
        The dashed line marks the moment arm: {(arm / 63).toFixed(2)}× the fixed radius.{" "}
        {fixed
          ? "The tendon stays the same distance from the pivot."
          : "The offset cam moves the tendon away from the pivot as the joint bends."}{" "}
        Compare at equal tension to isolate leverage. Spring travel is schematic.
      </p>
    </>
  );
}
