import { useState, useRef } from "react";
import Stack from "./Stack";
import { lazy, Suspense } from "react";
const Releva3D = lazy(() => import("./Releva3D"));
function Mechanism() {
  return (
    <Suspense fallback={<p role="status">Loading 3D model…</p>}>
      <Releva3D />
    </Suspense>
  );
}
import { ArrowRight, Play, Pause, Car, Truck, Bike, Bus, Ambulance } from "lucide-react";
function Tabs({ items, value, on }: { items: string[]; value: number; on: (i: number) => void }) {
  return (
    <div className="tabs">
      {items.map((item, i) => (
        <button key={item} aria-pressed={value === i} onClick={() => on(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}
function Runtime() {
  const [step, set] = useState(0);
  const stages = [
    [
      "User task",
      "The Manager receives a request and coordinates the roles it needs. A small task can skip most of the nine roles.",
    ],
    [
      "Model routing",
      "Qwen3 14B handles chat, DeepSeek-R1 14B reasoning, Qwen2.5-Coder 14B code and Phi-4-mini vision.",
    ],
    [
      "Planning",
      "The Planner breaks a request into steps. The Architect can shape the design before a Coder takes on implementation.",
    ],
    [
      "Hybrid retrieval",
      "nomic-embed-text encodes the query for vector search. Reciprocal Rank Fusion merges semantic matches with SQLite FTS5 keyword hits.",
    ],
    [
      "Memory",
      "Persistent memory brings prior context into the task. Decay reduces the weight of old material; consolidation combines related memories.",
    ],
    [
      "Tool execution",
      "Policy checks and explicit confirmation gate sensitive actions. Sandboxed tools run against a checkpointed workspace.",
    ],
    [
      "Verification",
      "Tester, Debugger and Reviewer roles can inspect the change. A failed step can return to an earlier checkpoint.",
    ],
    [
      "Result",
      "Server-Sent Events carry updates back to the client. Documenter and Learner roles can capture the outcome.",
    ],
  ];
  return (
    <div className="runtime">
      <Stack active={step} />
      <div>
        <Tabs items={stages.map((s) => s[0])} value={step} on={set} />
        <h3>
          0{step + 1} / {stages[step][0]}
        </h3>
        <p>{stages[step][1]}</p>
        <button onClick={() => set((step + 1) % 8)}>
          {step === 7 ? "Restart" : "Next stage"} <ArrowRight />
        </button>
      </div>
    </div>
  );
}
function Video() {
  const [profile, set] = useState(0),
    [split, move] = useState(50),
    [time, seek] = useState(0),
    [playing, toggle] = useState(false);
  const a = useRef<HTMLVideoElement>(null),
    b = useRef<HTMLVideoElement>(null);
  function stop() {
    a.current?.pause();
    b.current?.pause();
    toggle(false);
  }
  function jump(t: number) {
    stop();
    a.current!.currentTime = b.current!.currentTime = t;
    seek(t);
  }
  return (
    <>
      <Tabs
        items={["Quality · CRF 28", "Compact · CRF 43"]}
        value={profile}
        on={(n) => {
          jump(0);
          set(n);
        }}
      />
      <div className="video">
        <video
          ref={a}
          playsInline
          muted
          src="/source.mp4"
          onEnded={stop}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            seek(t);
            if (playing && b.current && Math.abs(b.current.currentTime - t) > 0.09)
              b.current.currentTime = t;
          }}
        />
        <video
          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
          ref={b}
          playsInline
          muted
          src={profile ? "/view43.mp4" : "/view28.mp4"}
        />
        <b>Source</b>
        <b>HEVC preview</b>
        <i style={{ left: split + "%" }} />
        <input
          aria-label="Comparison divider"
          type="range"
          value={split}
          onChange={(e) => move(+e.target.value)}
        />
      </div>
      <div className="flex gap-4 items-center my-4">
        <button
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            if (playing) return stop();
            if (time >= 4.99) jump(0);
            toggle(true);
            Promise.all([a.current!.play(), b.current!.play()]).catch(stop);
          }}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <input
          aria-label="Time"
          className="flex-1 min-w-0"
          type="range"
          step="0.01"
          max="5"
          value={time}
          onChange={(e) => jump(+e.target.value)}
        />
        {time.toFixed(1)} s
      </div>
      <h3>
        {profile ? "38.9" : "188.7"} KB <small>from 2.33 MB</small>
      </h3>
      <div className="meter">
        <i style={{ width: profile ? "1.67%" : "8.11%" }} />
      </div>
      <p>
        {profile
          ? "98.3% smaller · SSIM 0.9021 · PSNR 31.19 dB"
          : "91.9% smaller · SSIM 0.9816 · PSNR 40.74 dB"}
      </p>
      <p>
        Drag across the fan edges to inspect detail. Measured with FFmpeg on a five-second pan over
        PCParts artwork, not a VisionVault benchmark. Browser previews are H.264 copies of the HEVC
        outputs.
      </p>
    </>
  );
}
function Patch() {
  const [n, set] = useState(0);
  return (
    <>
      <Tabs items={["01 Test", "02 Classify", "03 Propose", "04 Re-check"]} value={n} on={set} />
      <small>
        {n ? "Standalone repair modules · not connected" : "Flask upload route · implemented"}
      </small>
      <pre>
        {
          [
            "FAILED   test_add\n\nassert add(3, 2) == 5\nAssertionError: 1 != 5",
            "Assertion mismatch\n\nExpected    5\nReturned    1\nCandidate   wrong operator",
            "arithmetic.py\n\n def add(a, b):\n−    return a - b\n+    return a + b",
            "Candidate check\n\n3 + 2 == 5     PASS\nFull suite     NOT RUN",
          ][n]
        }
      </pre>
      <p>
        {
          [
            "The route returns the pytest result. Continue to explore the unintegrated repair steps.",
            "The subtraction matches the observed value. That suggests a candidate, not a proven cause.",
            "Replace the operator and repeat the original assertion.",
            "The example now balances. No pytest process is running in this page.",
          ][n]
        }
      </p>
    </>
  );
}
function Logs() {
  const [n, set] = useState(0);
  return (
    <>
      <Tabs items={["Raw sample", "Normalize", "Compare"]} value={n} on={set} />
      <pre>
        {
          [
            "2026-01-10 09:01:00 ERROR Job 72 failed\n2026-01-10 09:01:01 ERROR Job 81 failed\n2026-01-10 09:01:02 ERROR Job 92 failed\n2026-01-10 09:01:03 ERROR Job 99 failed",
            "4 × ERROR Job <NUM> failed",
            "Job failures   1 → 4     4×\nError rate    10 → 40%   4×",
          ][n]
        }
      </pre>
      <p>
        {
          [
            "Four matching events from a ten-line window. The six remaining entries are informational.",
            "Replace changing job IDs before counting. All four now belong to one template.",
            "Compared with one error in ten baseline lines, both thresholds are crossed: template frequency ≥ 3× and error rate ≥ 2×.",
          ][n]
        }
      </p>
    </>
  );
}
function Hostel() {
  const [meal, set] = useState(false),
    [open, toggle] = useState(true),
    [n, tab] = useState(0),
    [entries, write] = useState(["", ""]);
  return (
    <>
      <Tabs items={["Meals", "Complaints", "Lost & found"]} value={n} on={tab} />
      <div className="devices">
        {["Student", "Admin"].map((role, i) => (
          <div key={role} className="phone">
            <small>Hostel Hub / {role}</small>
            <h3>{["Lunch today", "Complaints", "Lost & found"][n]}</h3>
            {!n ? (
              <>
                <p>{i ? `Meal count: ${Number(meal)}` : meal ? "Attending" : "Not attending"}</p>
                {i ? (
                  <button onClick={() => toggle(!open)}>
                    {open ? "Close" : "Open"} submissions
                  </button>
                ) : (
                  <button disabled={!open} onClick={() => set(!meal)}>
                    {!open ? "Closed" : meal ? "Cancel meal" : "Count me in"}
                  </button>
                )}
              </>
            ) : (
              <>
                <p>{entries[n - 1] || "No entries"}</p>
                <button
                  disabled={i ? !entries[n - 1] : !!entries[n - 1]}
                  onClick={() =>
                    write(
                      entries.map((v, j) =>
                        j === n - 1 ? (i ? "" : n === 1 ? "Leaking tap" : "Lost notebook") : v,
                      ),
                    )
                  }
                >
                  {i ? "Clear entry" : "Report " + (n === 1 ? "leaking tap" : "lost notebook")}
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
function Sensor() {
  const [n, set] = useState(0);
  return (
    <>
      <Tabs items={["Sustained smoke", "Brief disturbance"]} value={n} on={set} />
      <div className="bars">
        {Array.from({ length: 52 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                10 +
                Math.sin(i) * 4 +
                (i < 10 ? 0 : n && i > 25 ? 0 : Math.min(75, (i - 9) * 5)) +
                "%",
            }}
          />
        ))}
      </div>
      <p>SAFE / SUSPICIOUS / WARNING / VERIFYING</p>
      <h3>{n ? "FALSE_POSITIVE" : "CONFIRMED"}</h3>
      <p>
        {n
          ? "Readings fall back during verification. The alarm is rejected."
          : "Repeated high readings support confirmation after verification."}
      </p>
    </>
  );
}
function Energy() {
  const [route, set] = useState(30),
    [reserve, change] = useState(12);
  const total = 48 + Math.min(40, route) + reserve;
  return (
    <>
      <h3>Demand / 100 units</h3>
      <p>Local supply 48 · Procurement capped at 40</p>
      <label>
        Route capacity: {route}
        <input type="range" max="60" value={route} onChange={(e) => set(+e.target.value)} />
      </label>
      <label>
        Reserve release: {reserve}
        <input type="range" max="24" value={reserve} onChange={(e) => change(+e.target.value)} />
      </label>
      Baseline · local only
      <div className="meter">
        <i style={{ width: "48%" }} />
      </div>
      Maximum feasible · {Math.min(100, total)}
      <div className="meter">
        <i style={{ width: Math.min(100, total) + "%" }} />
      </div>
      <p>
        {total >= 100
          ? "Demand met."
          : `${100 - total} units unmet. ${route < 40 ? "Transport capacity" : "Procurement"} limits imports.`}
      </p>
    </>
  );
}
function Ledger() {
  const [amount, set] = useState("780"),
    [done, save] = useState(false);
  return (
    <>
      <div className="paper">Ravi &nbsp; / &nbsp; Rice &nbsp; ₹ 730</div>
      <p>Extracted: Ravi · 0.96 &nbsp; / &nbsp; Amount · 0.78 — review required</p>
      {done ? (
        <>
          <h3>Confirmed · ₹{amount}</h3>
          <p>Demo record in page memory only. No reminder sent.</p>
          <button
            onClick={() => {
              save(false);
              set("780");
            }}
          >
            Reset
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save(true);
          }}
        >
          <label>
            Check the amount (₹)
            <input
              type="number"
              required
              min="1"
              max="999999"
              value={amount}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <button>Confirm record</button>
        </form>
      )}
    </>
  );
}
function Vehicles() {
  return (
    <>
      <div className="vehicles">
        {[Car, Bike, Bus, Truck, Ambulance].map((Icon, i) => (
          <div key={i}>
            <Icon />
            <small>{["Car", "Bike", "Bus", "Truck", "Ambulance"][i]}</small>
          </div>
        ))}
      </div>
      {["Accuracy", "Precision", "Recall"].map((m, i) => (
        <div key={m}>
          {m} · {i === 1 ? 91.53 : 91.16}%
          <div className="meter">
            <i style={{ width: (i === 1 ? 91.53 : 91.16) + "%" }} />
          </div>
        </div>
      ))}
    </>
  );
}
function Tests() {
  const [n, set] = useState(0);
  return (
    <>
      <Tabs items={["Mobile · 375px", "Desktop · 1280px"]} value={n} on={set} />
      <h3>DEF-0{n + 1} / Fixed</h3>
      <p>
        {n
          ? "A cramped cart left too little space for the Remove control."
          : "The cart expanded to 446.58px inside a 375px viewport."}
      </p>
      <pre>
        Chromium / Firefox / WebKit{"\n"}Regression: no horizontal overflow{"\n"}Remove control
        fully visible
      </pre>
    </>
  );
}
function Magazine() {
  return (
    <div
      style={{
        background: "linear-gradient(0deg,#0009,transparent), url(/pcparts.webp) center/cover",
        padding: "18% 4% 5%",
      }}
    >
      <h2>FRAG_INDEX</h2>
      <small>Hardware / Laptops / Esports / Releases</small>
    </div>
  );
}
const views = [
  Runtime,
  Video,
  Patch,
  Logs,
  Hostel,
  Sensor,
  Energy,
  Ledger,
  Mechanism,
  Vehicles,
  Tests,
  Magazine,
];
export default function Exhibit({ index }: { index: number }) {
  const View = views[index];
  return (
    <section className={"lab lab" + index}>
      <div className="mono">
        {
          [
            "Runtime map · illustrative sequence",
            "Compression lab · local sample",
            "Repair walkthrough · example only",
            "Template explorer · synthetic logs",
            "Workflow illustration · local simulation",
            "Verification trace · simulation",
            "Allocation sandbox · assumed inputs",
            "Synthetic ledger · review simulation",
            "Interactive 3D model · illustrative geometry",
            "Team validation report",
            "Browser lab · documented defects",
            "Editorial study · PCParts artwork",
          ][index]
        }
      </div>
      <View />
    </section>
  );
}
