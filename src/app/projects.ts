export const github = "https://github.com/dhanush708";
export const linkedin = "https://linkedin.com/in/dhanush-anbu-458651351";
export const projects = [
  {
    slug: "aloy",
    name: "ALOY",
    title: "Local-first AI operating system",
    repo: "ALOY-Core",
    extra: "ALOY",
    area: "Agent systems",
    stack: "Python · FastAPI · Ollama · SQLite · FTS5 · Vector retrieval",
    problem:
      "A language model can suggest the next action. A runtime has to decide which model to ask, what it should remember and when to stop for permission.",
    approach:
      "ALOY separates those decisions. An asynchronous event bus coordinates role-specific state machines, so planning, tool use and verification can move independently. Server-Sent Events carry progress to the interface.",
    detail:
      "A keyword match can recover an exact identifier that a semantic search misses. Reciprocal Rank Fusion combines the FTS5 and vector rankings without treating their raw scores as interchangeable. Memory consolidation and decay keep older context from dominating every task.",
    limit:
      "Local-first still allows outbound web search. Sandbox boundaries, policy checks and confirmation reduce risk without guaranteeing safety. ALOY is proprietary.",
    evidence:
      "Both v1.0 repository badges report 531 passing tests. The core documentation lists 531 collected pytest cases. These are project reports, not a new test run.",
  },
  {
    slug: "visionvault",
    name: "VisionVault AI",
    title: "Intelligent video compression & analysis",
    repo: "VisionVault-AI",
    demo: "https://vision-vault-ai.vercel.app",
    area: "Computer vision",
    stack: "React · TypeScript · Python · FastAPI · OpenCV · FFmpeg · H.265",
    problem:
      "Smaller files are useful only if the details that matter survive. How do you inspect that trade-off before choosing an encoding profile?",
    approach:
      "OpenCV samples frames for motion, brightness, noise, sharpness and edge density. Frame differences, entropy and scene complexity help describe what the encoder has to preserve.",
    detail:
      "The HEVC pipeline uses NVENC where available and falls back to libx265 on CPU. FFmpeg compares decoded frames with the source. SSIM looks at local structure; PSNR measures signal relative to pixel error. Neither tells you whether a particular detail is still legible.",
    limit:
      "The Real-ESRGAN-style enhancement stages are simulated. The example here isolates compression, not enhancement. Results depend on the clip and settings.",
  },
  {
    slug: "patchpilot",
    name: "PatchPilot",
    title: "Verification-first code repair prototype",
    repo: "patchpilot",
    area: "Developer tools",
    stack: "Python · Flask · pytest",
    problem:
      "A plausible edit is not evidence that a bug is fixed. The starting point for a repair should be a failure you can reproduce.",
    approach:
      "The active Flask route accepts an upload, runs pytest and returns the result. That report is the boundary of the connected application.",
    detail:
      "Separate repair modules classify the failure, propose deterministic or generic edits, apply a candidate and run verification again. Repeating the failing test gives the proposal a concrete acceptance condition.",
    limit:
      "The upload route does not invoke the repair pipeline. The example below walks through separate modules, not autonomous edits to a real repository.",
  },
  {
    slug: "loglens",
    name: "LogLens",
    title: "Explainable log anomaly detection",
    repo: "loglens",
    area: "Observability",
    stack: "Python · Flask · Regular expressions",
    problem:
      "A new request ID can make an old error look new. Counting literal lines hides the recurring events that operators need to see.",
    approach:
      "A strict parser accepts YYYY-MM-DD HH:MM:SS LEVEL message with INFO, WARN or ERROR. Malformed lines are counted separately. Regex rules replace changing values with stable tokens.",
    detail:
      "The first valid sample establishes a baseline. Later comparisons can identify unseen templates, a frequency increase of at least 3× or an error rate at least 2× the baseline. Each flag can be traced back to a count or ratio.",
    limit:
      "This is deterministic pattern matching, not machine learning. Restarting the process clears the baseline. Free-form log formats are not inferred.",
  },
  {
    slug: "hostel-hub",
    name: "Hostel Hub",
    title: "Hostel management application",
    repo: "hostel-hub",
    area: "Mobile product",
    stack: "Flutter · Dart · Firebase Firestore · SharedPreferences",
    problem:
      "A hostel kitchen needs a count before cooking. Students need a simple way to say they will eat, report a fault or find a missing item.",
    approach:
      "The Flutter app gives students a short path to record meal intentions. The administrator can open or close submissions and read the live count from the same Firestore data.",
    detail:
      "Complaints and lost-and-found reports use shared collections too. Instead of routing a verbal report through multiple people, the student writes an entry the administrator can read and clear.",
    limit:
      "A prototype with a fixed administrator account. Institutional identity checks, flexible role management and a complete offline workflow remain unresolved.",
  },
  {
    slug: "adms",
    name: "Autonomous Disaster Management System",
    title: "Sensor-driven hazard verification",
    repo: "Autonomous-Disaster-Management-System",
    area: "Embedded systems · Team",
    stack:
      "ESP32 · MPU6050 · Smoke sensors · DHT22 · micro-ROS · Python · UDP · Flask · REST · Chart.js",
    problem:
      "A single smoke spike and a sustained fire signal should not trigger the same response. Our team explored how to separate disturbances from persistent hazards.",
    approach:
      "ESP32 nodes collect motion, smoke, temperature and humidity readings. The communication layer uses micro-ROS and UDP. Python engines evaluate sensor history for forest fires, landslides, earthquakes and cloudbursts.",
    detail:
      "Confidence advances through a verification stage before the system confirms or rejects an event. Flask exposes the decisions through REST for a Chart.js dashboard.",
    limit:
      "Rover integration is future work. The public tree documents the hardware and contains the decision software, but no physical build photos. The trace is illustrative.",
  },
  {
    slug: "energy-resilience",
    name: "Energy Resilience Decision Engine",
    title: "Resource allocation under disruption",
    repo: "energy-resilience-decision-engine",
    demo: "https://energy-resilience-decision-engine.vercel.app",
    area: "Decision systems",
    stack: "React · TypeScript · FastAPI · Python · Gemini 2.5 Flash · SciPy HiGHS",
    problem:
      "A disruption report describes what changed. It does not say how to allocate limited supply across constrained routes.",
    approach:
      "Gemini structures event information in live AI mode. Cached fixtures provide a separate repeatable input path. A deterministic linear program in HiGHS allocates resources within procurement, supply and logistics limits.",
    detail:
      "The interface compares baseline and optimized allocations, keeping provenance alongside assumptions. A counterfactual changes one constraint to expose the bottleneck.",
    limit:
      "Scenarios reflect assumptions, not forecasts. This local illustration uses simple capacity arithmetic, not the deployed solver.",
    image: true,
  },
  {
    slug: "khatalens",
    name: "KhataLens",
    title: "Human-reviewed ledger digitization",
    repo: "khatalens",
    area: "Applied AI",
    stack:
      "React · TypeScript · Python · AWS Lambda · Bedrock · S3 · API Gateway · DynamoDB · CloudFront · CloudWatch · AWS SAM · Pydantic",
    problem:
      "A misread handwritten amount can change what someone owes. Extraction needs a checkpoint before it changes the ledger.",
    approach:
      "A compressed image goes to S3 by presigned upload. Bedrock extracts fields, Pydantic validates the structure and scores below 0.85 draw attention to uncertain readings.",
    detail:
      "Only explicit confirmation creates a DynamoDB record. The dues dashboard can prepare English, Hindi or Tamil reminders without sending them automatically.",
    limit:
      "A synthetic demo fallback exists. Five synthetic samples cannot establish real-world handwriting accuracy.",
    evidence:
      "Project documentation reports 20/20 backend tests, 100% F1 on 25 synthetic rows and a 75% reduction in Lambda execution time with client compression and presigned uploads.",
  },
  {
    slug: "releva",
    name: "RELEVA",
    title: "Variable-assistance hand orthosis simulation",
    repo: "releva-simulation",
    demo: "https://releva-simulation.vercel.app",
    area: "Mechanical simulation",
    stack: "TypeScript · Vite · Three.js · Kinematics · Spring mechanics",
    problem:
      "A spring pulls harder as it stretches. Can a changing cam profile shape the assistance a finger receives through its range of motion?",
    approach:
      "The simulation models tendon travel and the effective moment arm as the joint rotates. Spring force multiplied by that perpendicular distance gives joint torque.",
    detail:
      "A fixed-radius comparison isolates the geometry effect. Energy accounting checks work against stored spring energy before considering digital manufacturing concepts.",
    limit:
      "Computational feasibility only. This is not a clinically validated or certified device. The exhibit simplifies the hand to a single joint.",
    evidence: "The simulation documentation reports 12 passing physics acceptance tests.",
  },
  {
    slug: "vehicle-classification",
    name: "Vehicle Classification AI",
    title: "Five-class visual recognition",
    repo: "vehicle-classification-ai",
    area: "Computer vision · Tamil Geeks team",
    stack: "Python · TensorFlow / Keras · MobileNetV2 · Flask",
    problem: "How can a camera workflow turn a frame into an intelligible vehicle label?",
    approach:
      "Our team used MobileNetV2 for image classification. Flask connects image and live camera inputs to a five-class prediction with confidence evaluation.",
    detail:
      "The output distinguishes cars, bikes, buses, trucks and ambulances. Audio feedback adds a second way to convey the result.",
    limit:
      "Validation data is not a guarantee of performance on new roads, viewpoints or lighting.",
    evidence: "Documented validation: 91.16% accuracy, 91.53% precision and 91.16% recall.",
  },
  {
    slug: "checkout-tests",
    name: "Mini Checkout Browser Tests",
    title: "Cross-browser quality engineering",
    repo: "mini-checkout-browser-tests",
    area: "Test automation",
    stack: "HTML · CSS · JavaScript · Playwright",
    problem:
      "A checkout can pass a happy-path test while hiding the remove button on a small screen.",
    approach:
      "A synthetic stationery cart exercises input and quantity validation, integer paise arithmetic, duplicate submission prevention and HTML injection prevention.",
    detail:
      "Playwright runs the flow on Chromium, Firefox and WebKit. Regression checks cover mobile overflow and a cramped desktop cart, two defects found and fixed.",
    limit: "A test application, not a payment platform.",
    evidence:
      "Documented runs: 10/10 Chromium, 30/30 across browsers and 100/100 repeated stability checks.",
    image: true,
  },
  {
    slug: "pcparts",
    name: "PCParts / FRAG_INDEX",
    title: "Hardware and competitive gaming publication",
    repo: "pcparts",
    extra: "cyber-core-chronicle",
    area: "Editorial engineering",
    stack: "React · TypeScript · TanStack Start",
    problem:
      "Hardware features, gaming laptop coverage and short tournament updates compete for attention on the same page.",
    approach:
      "The connected publication uses a shared page shell with a lead story, article previews and dedicated space for fast-scanning reference information.",
    detail:
      "Editorial hierarchy separates long reads from esports, game releases and the price index. PCParts and Cyber Core Chronicle are presented here as one body of work.",
    limit:
      "The price index and tournament ticker are largely static editorial content, not verified live feeds.",
  },
];
export const number = (n: number) => String(n + 1).padStart(2, "0");
export const resume = "/resume/Dhanush_A_Resume.pdf";
// Delivery type, in project order. Team projects are labelled explicitly.
export const kinds = [
  "Proprietary runtime · v1.0",
  "Full-stack prototype · live demo",
  "Prototype · partially integrated",
  "Deterministic analyzer",
  "Mobile prototype",
  "Team hardware project",
  "Full-stack system · live demo",
  "Serverless prototype",
  "Feasibility simulation · live demo",
  "Team ML project · Tamil Geeks",
  "Quality-engineering lab",
  "Editorial platform",
];
// Documented figures only. Each links to the case study that qualifies it.
export const proofs = [
  { value: "531", label: "pytest cases documented for the v1.0 runtime", slug: "aloy" },
  {
    value: "30/30",
    label: "Playwright runs across Chromium, Firefox and WebKit",
    slug: "checkout-tests",
  },
  {
    value: "100/100",
    label: "repeated stability runs, two layout defects fixed",
    slug: "checkout-tests",
  },
  { value: "20/20", label: "backend tests reported for the review pipeline", slug: "khatalens" },
  { value: "12", label: "physics acceptance tests reported for the cam model", slug: "releva" },
  {
    value: "91.16%",
    label: "documented validation accuracy, five vehicle classes",
    slug: "vehicle-classification",
  },
];
export const capabilities = [
  {
    name: "LLM & agent systems",
    note: "Routing between local models, hybrid retrieval, memory and gated tool use. Language models structure information; deterministic code makes the decisions that must be exact.",
    slugs: ["aloy", "energy-resilience", "khatalens"],
  },
  {
    name: "Backend & APIs",
    note: "FastAPI and Flask services, event-driven execution, Server-Sent Events, serverless functions with presigned uploads and validated schemas.",
    slugs: ["aloy", "visionvault", "khatalens", "loglens"],
  },
  {
    name: "Computer vision & media",
    note: "Frame analysis with OpenCV, HEVC encoding through FFmpeg with SSIM / PSNR evaluation, and transfer-learned image classification.",
    slugs: ["visionvault", "vehicle-classification"],
  },
  {
    name: "Testing & verification",
    note: "Failure reproduction before repair, cross-browser regression suites, stability runs and explainable, threshold-based anomaly reports.",
    slugs: ["patchpilot", "checkout-tests", "loglens"],
  },
  {
    name: "Optimization & decision systems",
    note: "Linear programming with SciPy HiGHS under supply, procurement and logistics constraints, with baseline and counterfactual comparisons.",
    slugs: ["energy-resilience"],
  },
  {
    name: "Embedded & hardware",
    note: "ESP32 sensor nodes, micro-ROS and UDP transport, and confidence-based verification before an alert is confirmed. Team project.",
    slugs: ["adms"],
  },
  {
    name: "Simulation & 3D",
    note: "Kinematics, spring mechanics and energy accounting rendered with Three.js, checked by physics acceptance tests.",
    slugs: ["releva"],
  },
  {
    name: "Product & frontend",
    note: "React / TypeScript interfaces, a Flutter + Firestore mobile app and an editorial publication built with TanStack Start.",
    slugs: ["hostel-hub", "pcparts", "visionvault"],
  },
];
