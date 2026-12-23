import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Play, RotateCcw } from "lucide-react";
import Mechanism from "./Mechanism";

// Schematic units: cam radius 0.63, eccentric offset 0.23. The cam is fixed to the
// finger, so its centre swings upward as the joint flexes and lifts the tendon.
const R = 0.63,
  E = 0.23;
const views: Record<string, [number, number, number]> = {
  Oblique: [1.4, 2.1, 5.6],
  Side: [0, 0.3, 6.2],
  Top: [0, 6.4, 0.6],
};

function geometryFor(angle: number, fixed: boolean) {
  const a = (angle * Math.PI) / 180;
  const cx = fixed ? 0 : -E * Math.cos(a),
    cy = fixed ? 0 : E * Math.sin(a);
  const arm = cy + R;
  const springEnd = -1.25 + angle * 0.0065 + cx;
  return { a, cx, cy, arm, springEnd };
}

export default function Releva3D() {
  const host = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const api = useRef<{
    update: (angle: number, fixed: boolean) => void;
    view: (v: string) => void;
  } | null>(null);
  const [angle, setAngle] = useState(32);
  const [fixed, setFixed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(...views.Oblique);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.target.set(-0.45, 0.25, 0);
    controls.minPolarAngle = 0.05;
    controls.maxPolarAngle = Math.PI / 1.9;

    scene.add(new THREE.HemisphereLight(0xdff4ff, 0x1a2228, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff8a5c, 1.1);
    rim.position.set(-4, 1, -3);
    scene.add(rim);

    const metal = (color: number, rough = 0.35) =>
      new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: rough });
    const base = metal(0x5b6a76, 0.55),
      finger = metal(0xa9bfcb, 0.4),
      camMat = metal(0x6f93a8, 0.32),
      steel = metal(0xdbe7f0, 0.2);

    // Fixed hand segment: two side plates either side of the cam.
    for (const z of [-0.42, 0.42]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.34, 0.12), base);
      plate.position.set(-1.45, 0, z);
      scene.add(plate);
    }
    // Moving finger segment, cam and pin rotate together about the joint axis (z).
    const joint = new THREE.Group();
    scene.add(joint);
    for (const z of [-0.42, 0.42]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.4, 0.14), finger);
      plate.position.set(1.05, 0, z);
      joint.add(plate);
    }
    const cam = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.5, 72), camMat);
    cam.rotation.x = Math.PI / 2;
    joint.add(cam);
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(R, R, 0.5, 72), 30),
      new THREE.LineBasicMaterial({ color: 0xbfefff, transparent: true, opacity: 0.6 }),
    );
    edge.rotation.x = Math.PI / 2;
    joint.add(edge);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 24), steel);
    pin.rotation.x = Math.PI / 2;
    scene.add(pin);

    const tendonMat = new THREE.MeshStandardMaterial({
      color: 0xff7a50,
      emissive: 0x7a1c00,
      roughness: 0.5,
    });
    const springMat = metal(0xd6e4ee, 0.25);
    let spring: THREE.Mesh | null = null,
      tendon: THREE.Mesh | null = null;
    const armLine = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.06, gapSize: 0.05 }),
    );
    scene.add(armLine);
    const grid = new THREE.GridHelper(8, 32, 0x3c5566, 0x23333e);
    grid.position.y = -2.2;
    scene.add(grid);

    let state = { angle: 32, fixed: false };
    const anchors = [
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ];

    function rebuild() {
      const { a, cx, cy, arm, springEnd } = geometryFor(state.angle, state.fixed);
      joint.rotation.z = -a;
      cam.position.set(state.fixed ? 0 : -E, 0, 0);
      edge.position.copy(cam.position);
      // Spring: helix along x from a fixed anchor to the moving tendon end.
      const start = -2.75;
      const helix = new THREE.CatmullRomCurve3(
        Array.from({ length: 220 }, (_, i) => {
          const t = i / 219,
            turn = t * Math.PI * 2 * 13;
          return new THREE.Vector3(
            start + (springEnd - start) * t,
            arm + 0.12 * Math.cos(turn),
            0.12 * Math.sin(turn),
          );
        }),
      );
      spring?.geometry.dispose();
      if (spring) scene.remove(spring);
      spring = new THREE.Mesh(new THREE.TubeGeometry(helix, 440, 0.018, 6), springMat);
      scene.add(spring);
      // Tendon: straight run to the cam's upper tangent, then wraps to the finger side.
      const pts = [new THREE.Vector3(springEnd, arm, 0)];
      const from = Math.PI / 2,
        to = -a;
      for (let k = 0; k <= 40; k++) {
        const th = from + (to - from) * (k / 40);
        pts.push(
          new THREE.Vector3(cx + (R + 0.015) * Math.cos(th), cy + (R + 0.015) * Math.sin(th), 0),
        );
      }
      tendon?.geometry.dispose();
      if (tendon) scene.remove(tendon);
      tendon = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.03, 8),
        tendonMat,
      );
      scene.add(tendon);
      armLine.geometry.setFromPoints([
        new THREE.Vector3(0, 0, 0.3),
        new THREE.Vector3(0, arm, 0.3),
      ]);
      armLine.computeLineDistances();
      anchors[0].set((start + springEnd) / 2, arm + 0.2, 0);
      anchors[1].set(cx + 0.05, arm + 0.05, 0);
      anchors[2].set(
        cx + (R + 0.05) * Math.cos(-a - 0.6),
        cy + (R + 0.05) * Math.sin(-a - 0.6),
        0.25,
      );
      anchors[3].set(0, arm * 0.3, 0.3);
      render();
    }
    function render() {
      renderer.render(scene, camera);
      const w = el.clientWidth,
        h = el.clientHeight;
      anchors.forEach((v, i) => {
        const node = labels.current[i];
        if (!node) return;
        const p = v.clone().project(camera);
        node.style.transform = `translate(${((p.x + 1) / 2) * w}px, ${((1 - p.y) / 2) * h}px)`;
      });
    }
    function resize() {
      const w = el.clientWidth,
        h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    }
    controls.addEventListener("change", render);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    api.current = {
      update(angle, fixed) {
        state = { angle, fixed };
        rebuild();
      },
      view(name) {
        camera.position.set(...views[name]);
        controls.update();
        render();
      },
    };
    resize();
    rebuild();
    return () => {
      ro.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, []);

  useEffect(() => api.current?.update(angle, fixed), [angle, fixed]);

  // Sweep the joint once through its range; skipped when reduced motion is requested.
  useEffect(() => {
    if (!playing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAngle(70);
      setPlaying(false);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min((t - t0) / 3200, 1);
      setAngle(Math.round(35 - 35 * Math.cos(k * Math.PI * 2)));
      if (k < 1) raf = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  if (failed) return <Mechanism />;
  const { arm } = geometryFor(angle, fixed);
  return (
    <>
      <div className="tabs">
        {["Variable radius", "Fixed radius"].map((s, i) => (
          <button key={s} aria-pressed={fixed === !!i} onClick={() => setFixed(!!i)}>
            {s}
          </button>
        ))}
      </div>
      <div className="viewer" ref={host}>
        {["01 Spring", "02 Tendon", "03 Cam", "04 Moment arm"].map((t, i) => (
          <span
            key={t}
            className={"tag t" + i}
            ref={(n) => {
              labels.current[i] = n;
            }}
          >
            {t}
          </span>
        ))}
        <div className="viewerHint mono">Drag to rotate</div>
        <div className="viewerViews">
          {Object.keys(views).map((v) => (
            <button key={v} onClick={() => api.current?.view(v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="viewerControls">
        <label>
          Joint flexion · {angle}°
          <input type="range" max="70" value={angle} onChange={(e) => setAngle(+e.target.value)} />
        </label>
        <button onClick={() => setPlaying(true)} disabled={playing}>
          <Play size={16} /> Sweep motion
        </button>
        <button
          onClick={() => {
            setAngle(32);
            api.current?.view("Oblique");
          }}
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <div className="armReadout">
        <div>
          <small>Moment arm</small>
          <strong>{(arm / R).toFixed(2)}×</strong>
          <span>of the fixed radius</span>
        </div>
        <p>
          Torque is tendon tension multiplied by the moment arm, the perpendicular distance from the
          joint axis to the tendon.{" "}
          {fixed
            ? "With a fixed radius that distance never changes, so torque only follows the spring."
            : "The eccentric cam lifts the tendon away from the axis as the finger bends, adding leverage late in flexion."}{" "}
          Illustrative geometry, not RELEVA’s exact profile.
        </p>
      </div>
    </>
  );
}
