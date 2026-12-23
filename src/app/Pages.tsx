import { useEffect, useState, lazy, Suspense } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useParams } from "react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  ArrowLeft,
  Globe,
  Github,
  Linkedin,
  Menu,
  X,
  Plus,
  ScanLine,
  GitPullRequest,
  ChartNoAxesCombined,
  Smartphone,
  Search,
  FileText,
} from "lucide-react";
import { projects, number, github, linkedin, resume, kinds } from "./projects";
import Stack from "./Stack";
import Palette from "./Palette";
import { Proof, Capabilities, Principles, ResumeMissing, isResumePath } from "./Sections";
const Exhibit = lazy(() => import("./Exhibit"));
const pages = ["Home", "Work", "About", "Experience"];
function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Dhanush A. home">
      DA<span>.</span>
    </Link>
  );
}
function Clock() {
  const [time, set] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="location mono">
      <Globe size={17} />
      Coimbatore, India <i />
      {time.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })} IST
    </div>
  );
}
export default function Shell() {
  const [open, set] = useState(false);
  const [palette, setPalette] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    set(false);
    document.title =
      (projects.find((p) => pathname === "/projects/" + p.slug)?.name ||
        pages.find((p) => "/" + p.toLowerCase() === pathname) ||
        "Engineering Portfolio") + " — Dhanush A.";
  }, [pathname]);
  return (
    <>
      <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
        <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        <div className="wrap flex items-center justify-between">
          <Logo />
          <nav className={open ? "shown" : ""}>
            {pages.map((page, i) => (
              <NavLink
                key={page}
                to={i ? "/" + page.toLowerCase() : "/"}
                className={({ isActive }) =>
                  isActive || (i === 1 && pathname.startsWith("/projects/")) ? "current" : ""
                }
                onClick={() => set(false)}
              >
                {page}
              </NavLink>
            ))}
            <a className="navResume" href={resume} target="_blank" rel="noopener">
              Resume
            </a>
          </nav>
          <div className="headerTools">
            <button
              className="searchBtn"
              onClick={() => setPalette(true)}
              aria-label="Open command menu (Ctrl+K)"
            >
              <Search size={17} />
              <kbd>Ctrl K</kbd>
            </button>
            <a className="resumeBtn" href={resume} target="_blank" rel="noopener">
              Resume <FileText size={16} />
            </a>
            <a className="contact" href="#contact" onClick={() => set(false)}>
              Contact <ArrowUpRight size={17} />
            </a>
          </div>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <Palette open={palette} close={() => setPalette(false)} />
      <main key={pathname}>
        <Outlet />
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="label">Contact</div>
          <h2>
            Let’s connect<span>.</span>
          </h2>
          <p>Looking ahead to 2028 graduate placements and full-time engineering roles.</p>
          <div className="actions">
            <a href={resume} target="_blank" rel="noopener">
              Resume <ArrowUpRight />
            </a>
            <a href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
          <div className="base flex items-center gap-6">
            <Logo />
            <Link to="/work">Work</Link>
            <Link to="/about">About</Link>
            <Link to="/experience">Experience</Link>
            <a href={resume} target="_blank" rel="noopener">
              Resume
            </a>
            <a className="ml-auto" href="#" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}
export function Home() {
  return (
    <>
      <section
        className="hero"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          e.currentTarget.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
          e.currentTarget.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
        }}
      >
        <div className="wrap">
          <div className="intro">
            <div className="label">AI &amp; backend engineering · B.Tech AI &amp; DS · 2028</div>
            <h1>
              Dhanush A<span>.</span>
            </h1>
            <p>
              I build AI systems, backend software, and computer vision tools with a focus on
              reliability and real-world use.
            </p>
            <div className="actions">
              <a className="pill" href="#selected">
                Explore work <ArrowDownRight size={19} />
              </a>
              <a className="ghost" href={resume} target="_blank" rel="noopener">
                Resume <FileText size={17} />
              </a>
              <a className="social" href={github} aria-label="GitHub">
                <Github size={21} />
              </a>
              <a className="social" href={linkedin} aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
            <div className="status mono">
              <i /> Open to 2028 graduate & full-time engineering roles
            </div>
          </div>
          <Clock />
          <div className="portrait">
            <div className="sun" />
            <img src="/dhanush.webp" alt="Dhanush A." />
            <Plus className="cross c1" />
            <Plus className="cross c2" />
            <Plus className="cross c3" />
            <div className="stamp mono">
              FIG. 01 &nbsp; / &nbsp; DHANUSH A. <b />
            </div>
          </div>
        </div>
      </section>
      <section id="selected" className="dark">
        <div className="wrap">
          <div className="sectionHead">
            <h2>
              Selected work<sup>[05]</sup>
            </h2>
            <Link to="/work">
              All projects <ArrowUpRight size={18} />
            </Link>
          </div>
          <Featured />
        </div>
      </section>
      <Proof />
      <Capabilities />
      <Principles />
      <section className="wrap closing">
        <div className="label">Beyond the work</div>
        <Link to="/about">
          About me <ArrowUpRight />
        </Link>
        <Link to="/experience">
          Experience & community <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}
function Featured() {
  return (
    <div className="featured">
      {projects.slice(0, 5).map((p, i) => {
        const Icon = [ScanLine, ScanLine, GitPullRequest, ChartNoAxesCombined, Smartphone][i];
        return (
          <Link key={p.slug} to={"/projects/" + p.slug} className={"feature f" + i}>
            <div className="art">
              {i === 0 ? (
                <Stack active={3} />
              ) : i === 1 ? (
                <img loading="lazy" src="/pcparts.webp" alt="" />
              ) : i === 2 ? (
                <div className="diff">
                  − return a - b<br />+ return a + b
                </div>
              ) : i === 3 ? (
                <div className="bars">
                  {Array.from({ length: 62 }, (_, j) => (
                    <i
                      key={j}
                      style={{
                        height:
                          12 + Math.abs(Math.sin(j * 7)) * 22 + (j > 36 && j < 44 ? 56 : 0) + "%",
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="phone">
                  <Smartphone />
                  Hostel Hub<small>Meal intention</small>
                  <b>Count me in</b>
                </div>
              )}
              {i !== 0 && <Icon className="artIcon" />}
            </div>
            <div className="description">
              <div className="mono">
                {number(i)} &nbsp; / &nbsp; {p.area}
              </div>
              <h3>
                {p.name} <ArrowUpRight />
              </h3>
              <p>{p.title}</p>
              {!i && (
                <div className="caseLink">
                  Explore case study <ArrowRight size={18} />
                </div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function Work() {
  return (
    <div className="dark work">
      <div className="wrap">
        <div className="label">Project index / 12</div>
        <h1>
          Engineering work<span>.</span>
        </h1>
        <div className="jump">
          <a href="#featured">Featured (05)</a>
          <a href="#additional">Additional (04)</a>
          <a href="#archive">Archive (03)</a>
        </div>
        <div id="featured">
          <Featured />
        </div>
        {["Additional engineering", "Project archive"].map((label, g) => (
          <section id={g ? "archive" : "additional"} key={label}>
            <h2>{label}</h2>
            {projects.slice(g ? 9 : 5, g ? 12 : 9).map((p) => (
              <Link className="row" key={p.slug} to={"/projects/" + p.slug}>
                <small>{number(projects.indexOf(p))}</small>
                <strong>{p.name}</strong>
                <small>{p.area}</small>
                <ArrowUpRight />
              </Link>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
export function Study() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return <Missing />;
  const p = projects[i],
    prev = projects[(i + projects.length - 1) % projects.length],
    following = projects[(i + 1) % projects.length],
    group =
      i < 5
        ? ["featured", "Featured"]
        : i < 9
          ? ["additional", "Additional"]
          : ["archive", "Archive"];
  return (
    <article className={"wrap study " + slug}>
      <div className="crumbs mono" aria-label="Breadcrumb">
        <Link to="/work">Work</Link>
        <span>/</span>
        <Link to={"/work#" + group[0]}>{group[1]}</Link>
        <span>/</span>
        <b>{p.name}</b>
      </div>
      <div className="label">
        Case {number(i)} / {p.area}
      </div>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <h3>{p.title}</h3>
      <dl className="glance">
        <div>
          <dt>Type</dt>
          <dd>{kinds[i]}</dd>
        </div>
        <div>
          <dt>Domain</dt>
          <dd>{p.area}</dd>
        </div>
        <div>
          <dt>Core stack</dt>
          <dd>{p.stack.split(" · ").slice(0, 3).join(" · ")}</dd>
        </div>
        <div>
          <dt>Evidence</dt>
          <dd>{p.evidence ? "Documented results" : "Illustrated in this case"}</dd>
        </div>
      </dl>
      <div className="actions">
        <a className="pill" href={github + "/" + p.repo}>
          Repository <ArrowUpRight size={17} />
        </a>
        {p.extra && (
          <a href={github + "/" + p.extra}>
            {i ? "Related publication" : "Documentation"} <ArrowUpRight size={17} />
          </a>
        )}
        {p.demo && (
          <a href={p.demo}>
            Open demo <ArrowUpRight size={17} />
          </a>
        )}
        {i === 5 && (
          <a href={github + "/" + p.repo + "#hardware"}>
            Hardware notes <ArrowUpRight size={17} />
          </a>
        )}
      </div>
      <CaseNav />
      <div className="pair" id="problem">
        <h2>The problem</h2>
        <p>{p.problem}</p>
      </div>
      <div id="explore">
        <Suspense fallback={<p role="status">Loading exhibit…</p>}>
          <Exhibit index={i} />
        </Suspense>
      </div>
      <div className="pair" id="how">
        <h2>How it works</h2>
        <div>
          <p>{p.approach}</p>
          <p>{p.detail}</p>
        </div>
      </div>
      {p.image && (
        <figure>
          <img
            loading="lazy"
            src={"/" + p.repo + ".webp"}
            alt={i === 6 ? "Optimization view" : "Desktop checkout cart"}
          />
          <figcaption className="mono">
            Project repository / {i === 6 ? "Optimization view" : "Desktop cart"}
          </figcaption>
        </figure>
      )}
      <div className="pair" id="notes">
        <h2>Engineering notes</h2>
        <div>
          <b>Built with</b>
          <p>{p.stack}</p>
          {p.evidence && (
            <>
              <b>Evidence</b>
              <p>{p.evidence}</p>
            </>
          )}
          <b>Scope & limitations</b>
          <p>{p.limit}</p>
        </div>
      </div>
      <div className="pager" role="navigation" aria-label="Project navigation">
        <Link to={"/projects/" + prev.slug}>
          <small>
            <ArrowLeft size={14} /> Previous · {number(projects.indexOf(prev))}
          </small>
          <strong>{prev.name}</strong>
          <span>{prev.area}</span>
        </Link>
        <Link className="pagerAll" to="/work">
          <small>Index</small>
          <strong>All 12 projects</strong>
        </Link>
        <Link to={"/projects/" + following.slug}>
          <small>
            Next · {number(projects.indexOf(following))} <ArrowRight size={14} />
          </small>
          <strong>{following.name}</strong>
          <span>{following.area}</span>
        </Link>
      </div>
    </article>
  );
}
const sections = [
  ["problem", "Problem"],
  ["explore", "Explore"],
  ["how", "How it works"],
  ["notes", "Evidence & limits"],
];
function CaseNav() {
  const [active, setActive] = useState("problem");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="caseNav" role="navigation" aria-label="On this page">
      {sections.map(([id, label], n) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "true" : undefined}>
          <small>0{n + 1}</small> {label}
        </a>
      ))}
    </div>
  );
}
export function About() {
  return (
    <section className="wrap bio">
      <div className="label">About / Coimbatore, India</div>
      <h1>
        Dhanush A<span>.</span>
      </h1>
      <div className="pair">
        <div className="photo">
          <img src="/dhanush.webp" alt="Dhanush A." />
        </div>
        <div>
          <h3>I like finding out what happens between the parts of a system.</h3>
          <p>
            A model returns an answer. Which context did it see? What happens if a tool fails
            halfway through a task? These are the questions that draw me to local LLMs, retrieval,
            agents and backend engineering.
          </p>
          <p>
            I also work with applied machine learning, computer vision, embedded systems and
            mechanical simulations. Moving between disciplines gives me different ways to test an
            idea, from comparing frames to checking the energy in a spring.
          </p>
          <p>
            I want to build software people can use, and understand it well enough to explain where
            it breaks.
          </p>
          <b>Education / Class of 2028</b>
          <p>
            B.Tech Artificial Intelligence and Data Science
            <br />
            Karpagam College of Engineering, Coimbatore, India
            <br />
            Expected graduation: 2028
          </p>
          <div className="actions">
            <Link className="pill" to="/experience">
              Experience <ArrowRight />
            </Link>
            <a className="ghost" href={resume} target="_blank" rel="noopener">
              Resume <FileText size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="wrap career">
      <div className="label">Experience & community</div>
      <h1>
        Working together<span>.</span>
      </h1>
      {[
        [
          "May – June 2026",
          "KCE + Enthu",
          "Embedded internship",
          "Worked in a five-person team on embedded systems.",
        ],
        [
          "May – July 2025",
          "Growbinar",
          "Discord lead",
          "Helped manage a Discord community of approximately 100–150 students.",
        ],
        [
          "Core team",
          "GDG KCE",
          "AI / ML",
          "Core team involvement in the AI and machine learning group.",
        ],
        ["Core team", "AWS Club", "Community", "Contributed as part of the club’s core team."],
        [
          "Organizing",
          "Hackathons",
          "Events",
          "Helped organize hackathon activities involving more than 30 teams.",
        ],
        ["Support", "SIH", "Mentoring", "Supported participants through informal mentoring."],
      ].map(([date, title, role, text]) => (
        <div className="pair" key={title}>
          <div>
            <small>{date}</small>
            <h2>{title}</h2>
          </div>
          <div>
            <b>{role}</b>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
export function Missing() {
  const { pathname } = useLocation();
  if (isResumePath(pathname)) return <ResumeMissing />;
  return (
    <div className="wrap closing">
      <h2>Page not found</h2>
      <Link to="/work">
        Browse work <ArrowRight />
      </Link>
    </div>
  );
}
