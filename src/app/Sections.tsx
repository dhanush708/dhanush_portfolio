import { useState } from "react";
import { Link, useRouteError, isRouteErrorResponse } from "react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, proofs, capabilities, resume } from "./projects";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

export function Proof() {
  return (
    <section className="proof">
      <div className="wrap">
        <div className="sectionHead">
          <h2>
            Evidence, not adjectives<span>.</span>
          </h2>
          <p className="mono">Figures as reported in each project’s documentation</p>
        </div>
        <div className="proofGrid">
          {proofs.map((f) => (
            <Link key={f.label} to={"/projects/" + f.slug} className="proofCell">
              <strong>{f.value}</strong>
              <p>{f.label}</p>
              <small>
                {bySlug(f.slug).name} <ArrowUpRight size={14} />
              </small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  const [active, setActive] = useState(0);
  const cap = capabilities[active];
  return (
    <section className="wrap capabilities">
      <div className="label">What I build with</div>
      <div className="capGrid">
        <div className="capList" role="tablist" aria-label="Capabilities">
          {capabilities.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {c.name}
            </button>
          ))}
        </div>
        <div className="capPanel" role="tabpanel" key={cap.name}>
          <h3>{cap.name}</h3>
          <p>{cap.note}</p>
          <div className="capProjects">
            {cap.slugs.map((s) => {
              const p = bySlug(s);
              return (
                <Link key={s} to={"/projects/" + s}>
                  <span>{p.name}</span>
                  <small>{p.title}</small>
                  <ArrowRight size={18} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const principles = [
  [
    "Measure before claiming",
    "The VisionVault comparison here uses a clip encoded and measured for this site, with the method written down. Where a number is only documented, it is labelled that way.",
    "visionvault",
  ],
  [
    "Deterministic where it matters",
    "In the Energy Resilience engine the language model only structures events. A linear-programming solver performs the allocation, so the numbers can be audited.",
    "energy-resilience",
  ],
  [
    "A person confirms what changes data",
    "KhataLens highlights readings below 0.85 confidence and writes nothing until someone confirms. Reminders are prepared, never sent automatically.",
    "khatalens",
  ],
  [
    "Say where it breaks",
    "Every case study ends with scope and limitations: PatchPilot’s unintegrated pipeline, LogLens’s in-memory baseline, RELEVA’s lack of clinical validation.",
    "patchpilot",
  ],
];

export function Principles() {
  return (
    <section className="principles dark">
      <div className="wrap">
        <div className="label">How I work</div>
        <ol>
          {principles.map(([title, text, slug], i) => (
            <li key={title}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link to={"/projects/" + slug}>
                {bySlug(slug).name} <ArrowUpRight size={16} />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ResumeMissing() {
  return (
    <div className="wrap closing">
      <div className="label">Resume</div>
      <h2>Resume not uploaded yet.</h2>
      <p style={{ margin: "24px 0 40px", maxWidth: "36em" }}>
        Place the PDF at <code>public/resume/Dhanush_A_Resume.pdf</code> and this link will open it
        directly. Meanwhile, the work and experience pages cover the same ground.
      </p>
      <Link to="/work">
        Browse work <ArrowRight />
      </Link>
    </div>
  );
}

export function isResumePath(path: string) {
  return path.toLowerCase().startsWith(resume.toLowerCase().replace(/[^/]+$/, ""));
}

// Shown instead of a blank page if anything throws while rendering a route.
export function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? error.status + " " + error.statusText
    : error instanceof Error
      ? error.message
      : String(error);
  return (
    <div className="wrap closing" role="alert">
      <div className="label">Something went wrong</div>
      <h2>This page failed to load.</h2>
      <pre className="errorText">{message}</pre>
      <a href="/">
        Reload home <ArrowRight />
      </a>
    </div>
  );
}
