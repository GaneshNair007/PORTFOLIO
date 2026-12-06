export type ProjectCategory =
  | 'AI & Agents'
  | 'Computer Vision'
  | 'Full-Stack & Cloud'
  | 'Quantum & Security'
  | 'ML & Data Science'
  | 'C & Foundations';

export interface ProjectEntry {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  language: string;
  stars: number;
  isFork?: boolean;
  accent: 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'indigo';
  description: string;
  highlights: string[];
  stack: string[];
  metricBadge: string;
  githubUrl: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Ganesh Nair',
  handle: 'GaneshNair007',
  role: 'AI Systems Architect & Full-Stack Engineer',
  education: 'B.Tech Artificial Intelligence & Machine Learning · Symbiosis Institute of Technology (SIT), Pune',
  location: 'Pune, India',
  email: 'nairganesh134@gmail.com',
  github: 'https://github.com/GaneshNair007',
  linkedin: 'https://www.linkedin.com/in/ganesh-nair-8ab1a5378/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/232020027?v=4',
  tagline:
    'Engineering autonomous agent swarms, local-first AI runtimes, and verifiable computer vision pipelines with software honesty.',
  philosophy:
    'Software honesty, rigorous testing, and verifiable execution — from deterministic policy guardrails and Merkle audit ledgers to INT8 edge vision and sub-second WebRTC streams.',
  heroMetrics: [
    { label: 'Public Repositories', value: '25+' },
    { label: 'Live Deployments', value: '7' },
    { label: 'Swarm Workforce', value: '105 Agents' },
    { label: 'Open Source Track', value: 'GSoC 2027' },
  ],
};

export const PHOTO_SLOTS = [
  {
    id: 'portrait-primary',
    label: 'Primary Portrait / Avatar',
    caption: 'Ganesh Nair — AI Systems Architect (SIT Pune)',
    src: 'https://avatars.githubusercontent.com/u/232020027?v=4',
    localDropPath: 'public/photos/portrait.jpg',
    status: 'active' as const,
  },
  {
    id: 'hackathon-stage',
    label: 'Hackathon / Demo Slot',
    caption: 'Drop your SIH / PCCOE Hackathon photo into public/photos/hackathon.jpg',
    src: '',
    localDropPath: 'public/photos/hackathon.jpg',
    status: 'slot' as const,
  },
  {
    id: 'lab-setup',
    label: 'Workspace / Hardware Slot',
    caption: 'Drop your RTX 4050 local AI workstation or campus photo into public/photos/workspace.jpg',
    src: '',
    localDropPath: 'public/photos/workspace.jpg',
    status: 'slot' as const,
  },
];

export const ENGINEERING_PILLARS = [
  {
    code: '01',
    title: 'Low-Latency Systems & Concurrency',
    summary:
      'Non-blocking async runtimes engineered with Python asyncio, FastAPI, WebSockets, WebRTC/WHIP, and deterministic priority queues.',
    tags: ['Python 3.12', 'Asyncio', 'FastAPI', 'WebRTC', 'SQLite WAL'],
  },
  {
    code: '02',
    title: 'Autonomous AI & FastMCP Protocols',
    summary:
      'Model Context Protocol servers, 3-tier intelligent routing (deterministic regex → local quantized SLMs → cloud reasoning), and multi-agent DAG orchestration.',
    tags: ['FastMCP', '105-Agent DAG', 'LiteLLM', 'ChromaDB', 'Groq'],
  },
  {
    code: '03',
    title: 'Computer Vision & Edge ML',
    summary:
      'Field-robust diagnostic vision pipelines using YOLOv8, INT8-quantized MobileNetV3, ResNet-18, PyTorch, and OpenCV quality gatekeepers.',
    tags: ['PyTorch 2.6', 'YOLOv8', 'OpenCV', 'MobileNetV3', 'CUDA'],
  },
  {
    code: '04',
    title: 'Engineering Rigor & Cryptographic Audit',
    summary:
      'Test-driven verification (pytest), AES-256-GCM vaults, Presidio DLP redaction, Merkle audit ledgers, and zero-black-box outputs.',
    tags: ['AES-256-GCM', 'Merkle Trees', 'Pytest', 'Presidio DLP', 'CI/CD'],
  },
];

export const TECH_STACK = [
  { group: 'Languages', items: ['Python 3.12+', 'TypeScript', 'JavaScript', 'C', 'SQL', 'Bash'] },
  { group: 'AI / ML & Vision', items: ['PyTorch', 'YOLOv8', 'OpenCV', 'Transformers', 'Scikit-Learn', 'ChromaDB', 'LiteLLM'] },
  { group: '3D & Frontend', items: ['React 19', 'Next.js 14', 'Three.js / R3F', 'GSAP', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Backend & Infra', items: ['FastAPI', 'FastMCP', 'WebSockets', 'WebRTC / MediaMTX', 'SQLite WAL', 'PostgreSQL', 'Redis', 'Docker'] },
];

export const GSOC_TARGETS = [
  {
    org: 'Python Software Foundation (PSF)',
    focus: 'Core runtime ergonomics, asyncio event loops, and package ecosystem tooling.',
  },
  {
    org: 'NumFOCUS',
    focus: 'High-performance scientific computing libraries (NumPy, SciPy, Pandas) & vector ops.',
  },
  {
    org: 'Red Hen Lab',
    focus: 'Multimodal audio/video parsing, speech feature extraction, and CV indexing pipelines.',
  },
  {
    org: 'TensorFlow / Keras / SymPy',
    focus: 'Graph compilation, symbolic computing, and edge deployment quantization pipelines.',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'jarvis',
    name: 'Jarvis',
    title: 'Project JARVIS',
    subtitle: 'Autonomous Personal AI OS · 105-Agent Swarm & 10-Layer Security Shield',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'cyan',
    metricBadge: '105 Agents · 87 Pytest Passed',
    description:
      'An autonomous personal AI operating system combining a 105-agent micro-workforce across 5 specialized divisions with a 10-layer zero-leak security shield and local RTX 4050 voice inference.',
    highlights: [
      'Parallelized 105-agent workforce across Recon, Analysis, Scaffolding, DevOps, and Dispatch with DAG scheduling',
      '10-layer defense-in-depth: AES-256-GCM vault, Presidio DLP secret redaction, fail-closed cloud router, and append-only Merkle audit ledger',
      'Aider-style AST codebase knowledge graph + local Kokoro-TTS and Faster-Whisper on NVIDIA RTX 4050',
    ],
    stack: ['Python 3.12', 'FastAPI', 'AES-256-GCM', 'Presidio DLP', 'Kokoro-TTS', 'Faster-Whisper'],
    githubUrl: 'https://github.com/GaneshNair007/Jarvis',
  },
  {
    id: 'switch-ai',
    name: 'switch-AI',
    title: 'Ship Court HQ (switch-AI)',
    subtitle: 'Multi-Agent Collaborative Decision Studio · Official Switch Protocol',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 2,
    accent: 'violet',
    metricBadge: '★ 2 Stars · 137 Python Tests',
    description:
      '“Your AI team investigates together. You make the decision.” Engineering headquarters and collaborative idea studio built on the official Switch protocol with Groq-powered inference.',
    highlights: [
      '137 passing local Python tests validating deterministic multi-agent consensus workflows',
      'Shared evidence investigation model where AI teammates surface trade-offs without overriding human judgment',
      'MIT-licensed protocol integration supporting business and creative decision pipelines',
    ],
    stack: ['Python', 'Switch Protocol', 'Groq', 'Pytest', 'Asyncio'],
    githubUrl: 'https://github.com/GaneshNair007/switch-AI',
  },
  {
    id: 'cortex-cloud-autopilot',
    name: 'CORTEX-CLOUD-AUTOPILOT-',
    title: 'CORTEX Cloud Autopilot',
    subtitle: 'Policy-Governed Incident Control Plane & Animated Operations Console',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'cyan',
    metricBadge: 'Live App · Policy-Guarded Ops',
    description:
      'Combines an animated React operations console with a Python incident control plane that retrieves operational evidence, proposes remediations, verifies deterministic policy, and validates telemetry.',
    highlights: [
      'Context-aware operational evidence retrieval engine paired with deterministic policy gating',
      'Controlled execution gateway with post-action telemetry verification',
      'Live animated React console deployed on Vercel with transparent sandbox boundaries',
    ],
    stack: ['Python', 'React', 'FastAPI', 'Policy Engine', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/CORTEX-CLOUD-AUTOPILOT-',
    liveUrl: 'https://cortex-cloud-autopilot.vercel.app',
  },
  {
    id: 'nayan',
    name: 'nayan-',
    title: 'NAYAN Urban Safety',
    subtitle: 'YOLOv8 + PyTorch Dynamic Emergency Corridor & Vision Safety Engine',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accent: 'amber',
    metricBadge: 'Live App · YOLOv8 India V2',
    description:
      'AI-driven dynamic emergency corridor and vision-first urban safety platform detecting traffic bottlenecks in real time to clear green corridors for ambulances and emergency vehicles.',
    highlights: [
      'Trained custom YOLOv8 India V2 (40 epochs) with PyTorch 2.6 CUDA acceleration',
      'FastAPI 1.0 inference backend coupled with a kinetic React 19.2 command dashboard',
      'Automated emergency vehicle priority dispatch and intersection telemetry',
    ],
    stack: ['YOLOv8', 'PyTorch 2.6', 'FastAPI', 'React 19', 'OpenCV'],
    githubUrl: 'https://github.com/GaneshNair007/nayan-',
    liveUrl: 'https://nayan-lovat.vercel.app',
  },
  {
    id: 'agrikavach',
    name: 'AgriKavach-Crop-Disease-AI',
    title: 'AgriKavach',
    subtitle: 'Edge AI Crop Pathology Suite · INT8 MobileNetV3 + OpenCV Gatekeeper',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accent: 'emerald',
    metricBadge: 'Live App · SIH PS4 Edge AI',
    description:
      'Standalone Edge AI crop disease diagnostic system built for Smart India Hackathon PS4, pairing a FastAPI + OpenCV pre-flight quality gatekeeper with INT8-quantized MobileNetV3 inference.',
    highlights: [
      'OpenCV quality gatekeeper rejects blurry/invalid leaf captures before model inference',
      'INT8-quantized MobileNetV3 delivers fast classification on low-resource rural hardware',
      'Mobile-first React + Tailwind client crafted with continuous-curvature squircle UI ergonomics',
    ],
    stack: ['PyTorch', 'MobileNetV3 INT8', 'OpenCV', 'FastAPI', 'React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/GaneshNair007/AgriKavach-Crop-Disease-AI',
    liveUrl: 'https://agri-kavach-crop-disease-ai.vercel.app',
  },
  {
    id: 'vostok-onion-grading',
    name: 'Onion-grading-deeplearning-SIH-',
    title: 'VOSTOK Onion Grading',
    subtitle: 'Procurement-Grade Deep Learning Inspection System (SIH26031)',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'rose',
    metricBadge: 'Live App · SIH26031',
    description:
      'Honest procurement-grade agricultural produce grading platform built with zero black-box outputs, zero fabricated labels, and strict clean-clone reproducibility smoke tests.',
    highlights: [
      'Every decision traces strictly to trained model weights, configurable policy, or explicit uncertainty status',
      'Trained exclusively on verified tracked dataset labels with full audit transparency',
      'Two-tier inference & inspection UI deployed live on Vercel',
    ],
    stack: ['Python', 'Deep Learning', 'Computer Vision', 'Reproducible ML', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/Onion-grading-deeplearning-SIH-',
    liveUrl: 'https://onion-grading-deeplearning-sih.vercel.app',
  },
  {
    id: 'aura',
    name: 'AURA',
    title: 'AURA Assessor',
    subtitle: 'Autonomous AI Technical Interviewer · Dreamer & Critic + FastMCP',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    isFork: true,
    accent: 'violet',
    metricBadge: 'FastMCP · Dual-Agent Engine',
    description:
      'Autonomous Understanding and Reasoning Assessor that tracks a candidate’s 31-day learning journey to run adaptive, hallucination-resistant technical interviews.',
    highlights: [
      'Dual-agent “Dreamer & Critic” architecture separating conversational flow from strict technical verification',
      'FastMCP (Model Context Protocol) backend grounding scoring against real curriculum evidence',
      'Dynamic difficulty scaling tailored to observed candidate strengths and gaps',
    ],
    stack: ['FastMCP', 'Python', 'TypeScript', 'Multi-Agent', 'RAG'],
    githubUrl: 'https://github.com/GaneshNair007/AURA',
  },
  {
    id: 'calmqueue',
    name: 'calmqueue',
    title: 'CalmQueue',
    subtitle: 'Local-First Open-Weight AI Notification Priority Engine',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'emerald',
    metricBadge: 'Live Demo · Hacktoberfest 2026',
    description:
      'Compresses 28 noisy daily notifications into 3 quiet, high-leverage action digests using local open-weight models with zero cloud data egress.',
    highlights: [
      '100% privacy-preserving local SLM triage for notification overload',
      'Architected and launched for Hacktoberfest 2026 (Week 3: Slow and Steady)',
      'FastAPI backend with interactive GitHub Pages live demo',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Local SLM', 'GitHub Pages'],
    githubUrl: 'https://github.com/GaneshNair007/calmqueue',
    liveUrl: 'https://ganeshnair007.github.io/calmqueue/',
  },
  {
    id: 'carbonerra-pccoe',
    name: 'PCCOE-HACKATHON',
    title: 'Carbonerra Savings Lab',
    subtitle: 'Web Sustainability & Transfer-Waste Regression Guardrail',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    accent: 'emerald',
    metricBadge: 'Hackathon · Web Sustainability',
    description:
      'Decision and action system for web teams that traces observed network transfer waste to reviewable source diffs, verifies UX parity, and blocks weight regressions in CI.',
    highlights: [
      '7-stage lifecycle: Measure → Diagnose → Prioritize → Reduce → Implement → Verify → Prevent Regression',
      'Connects real network transfer telemetry directly to actionable TypeScript/asset fixes',
      'Protects carbon and bandwidth savings automatically in release pipelines',
    ],
    stack: ['TypeScript', 'Web Perf', 'CI/CD Guardrails', 'Telemetry'],
    githubUrl: 'https://github.com/GaneshNair007/PCCOE-HACKATHON',
  },
  {
    id: 'quantum-rescue',
    name: 'ibm-x-quantum-computing-',
    title: 'QuantumRescue',
    subtitle: 'Hybrid Classical-Quantum Disaster Intelligence & OR-Tools Logistics',
    category: 'Quantum & Security',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'indigo',
    metricBadge: 'QAOA + VQNN + CP-SAT',
    description:
      'Hybrid classical-quantum disaster relief backend uniting ResNet-18 deep vision feature extraction, variational quantum neural networks, Google OR-Tools CP-SAT routing, and QAOA benchmarks.',
    highlights: [
      'CUDA-accelerated ResNet-18 damage perception feeding variational quantum classifiers',
      'Google OR-Tools CP-SAT solver benchmarked alongside parameterized QAOA optimization circuits',
      'Human-in-the-loop disaster logistics dispatch API built on Python 3.12',
    ],
    stack: ['Python 3.12', 'Qiskit / QAOA', 'PyTorch ResNet-18', 'Google OR-Tools'],
    githubUrl: 'https://github.com/GaneshNair007/ibm-x-quantum-computing-',
  },
  {
    id: 'voxbento',
    name: 'voxbento',
    title: 'Voxbento',
    subtitle: 'Open-Source Real-Time AI Live Event Interpretation Platform',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    isFork: true,
    accent: 'cyan',
    metricBadge: 'Live at voxbento.com',
    description:
      'Browser-first, zero-install simultaneous interpretation platform streaming live audio via WebRTC/WHIP → MediaMTX → WHEP with sub-second booth coordination.',
    highlights: [
      'Zero-install browser booth monitoring main floor video via Jitsi with real-time translated audio broadcast',
      'WebRTC WHIP/WHEP pipeline backed by MediaMTX and WebSocket relay handoff state',
      'Production deployment and documentation at voxbento.com',
    ],
    stack: ['WebRTC', 'WHIP / WHEP', 'MediaMTX', 'WebSockets', 'Jitsi'],
    githubUrl: 'https://github.com/GaneshNair007/voxbento',
    liveUrl: 'https://voxbento.com',
  },
  {
    id: 'h2s-monitor-sih',
    name: 'SIH',
    title: 'H₂S Monitor Platform',
    subtitle: 'Next.js 14 Industrial Workforce Cumulative Exposure Tracker',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    accent: 'amber',
    metricBadge: 'Next.js 14 · Safety Tech',
    description:
      'Role-based industrial safety platform tracking passive cumulative Hydrogen Sulfide (H₂S) exposure across workforces using colorimetric wristbands and calibrated confidence intervals.',
    highlights: [
      'Separate Shift Manager and Worker workflows tracking multi-shift cumulative wristband exposure',
      'Scientifically honest interval reporting (e.g. 4.8–6.2 ppm·h) with optical scan confidence metrics',
      'Built on Next.js 14 with strict role isolation and audit-ready worker history',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Colorimetric CV', 'Tailwind CSS'],
    githubUrl: 'https://github.com/GaneshNair007/SIH',
  },
  {
    id: 'agentic-ops',
    name: 'agentic_ops',
    title: 'Agentic Ops Control Plane',
    subtitle: 'Predictive Policy-Governed Cloud Operations UI & Audit Ledger',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    isFork: true,
    accent: 'cyan',
    metricBadge: 'Live App · L2 Guarded',
    description:
      'Predictive, policy-governed cloud control plane interface featuring live health telemetry, L2 safety policy guardrails, benchmark verification, and SHA-backed audit ledger inspection.',
    highlights: [
      'Real-time policy guardrails preventing unsafe autonomous remediation actions',
      'Interactive evaluation benchmark and audit ledger views',
    ],
    stack: ['TypeScript', 'React', 'Policy Guardrails', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/agentic_ops',
    liveUrl: 'https://agentic-ops-mauve.vercel.app',
  },
  {
    id: 'lord-job-atlas',
    name: 'lord',
    title: 'Job Atlas & Self-Healing Signal Engine',
    subtitle: 'Interactive Force-Field Map Dashboard & Pipeline Health Diffing',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accent: 'violet',
    metricBadge: 'Force-Field UI · Self-Healing',
    description:
      'Interactive signal mapping and self-healing pipeline telemetry web app with custom force-field backgrounds, payload diff viewer, and live pipeline health diagnostics.',
    highlights: [
      'Self-healing engine monitoring pipeline payloads and surfacing structural diffs',
      'Map dashboard with signal drawer and custom WebGL/Canvas force-field backdrop',
    ],
    stack: ['TypeScript', 'JavaScript', 'Python', 'Canvas FX'],
    githubUrl: 'https://github.com/GaneshNair007/lord',
  },
  {
    id: 'cinetrack-netflix',
    name: 'NETFLIX-RECOMMENDATION-SYSTEM',
    title: 'CineTrack Recommendation Engine',
    subtitle: 'FastAPI + React + TF-IDF Cosine Similarity Movie Platform',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'rose',
    metricBadge: 'Live App · TF-IDF + FastAPI',
    description:
      'Netflix-style movie recommendation and tracking web application powered by a FastAPI ML backend using TF-IDF vectorization and cosine similarity, paired with a React + Vite frontend.',
    highlights: [
      'Content-based recommendation ranking via TF-IDF + cosine similarity matrices',
      'Production-deployed React + Vite frontend on Vercel',
    ],
    stack: ['FastAPI', 'React', 'Vite', 'Scikit-Learn', 'TF-IDF'],
    githubUrl: 'https://github.com/GaneshNair007/NETFLIX-RECOMMENDATION-SYSTEM',
    liveUrl: 'https://netflix-recommendation-system-azure.vercel.app',
  },
  {
    id: 'nids-cyber',
    name: 'Network-Intrusion-Detection-System-Project',
    title: 'AI Network Intrusion Detection',
    subtitle: 'Supervised SVM & Unsupervised Anomaly Detection for Network Traffic',
    category: 'Quantum & Security',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'amber',
    metricBadge: 'Cybersecurity ML',
    description:
      'Machine learning cybersecurity pipeline identifying malicious packet patterns and anomalous network behavior through EDA, StandardScaler preprocessing, SVM classification, and anomaly detection.',
    highlights: [
      'Evaluated supervised Support Vector Machines alongside unsupervised anomaly detectors',
      'Full feature scaling, correlation diagnostics, and traffic classification metrics',
    ],
    stack: ['Python', 'Scikit-Learn', 'SVM', 'Pandas', 'Cybersecurity'],
    githubUrl: 'https://github.com/GaneshNair007/Network-Intrusion-Detection-System-Project',
  },
  {
    id: 'internship-matcher',
    name: 'internship-matcher',
    title: 'Internship Skill Matcher',
    subtitle: 'Skill Gap Radar & Company Matching Engine (Zscaler, Amazon, Visa)',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'cyan',
    metricBadge: 'Skill Gap Radar',
    description:
      'Interactive student career tool computing skill-match scores against top engineering internships and visualizing skill gaps via dynamic radar charts.',
    highlights: [
      'Pandas-driven weighted skill-matching engine with 18+ eligibility gate',
      'Interactive radar (spider) visualization highlighting targeted upskilling areas',
    ],
    stack: ['Python', 'Pandas', 'Streamlit', 'Data Visualization'],
    githubUrl: 'https://github.com/GaneshNair007/internship-matcher',
  },
  {
    id: 'cancer-lifetime-ml',
    name: '-Cancer-Patient-Lifetime-Prediction-using-Machine-Learning',
    title: 'Cancer Survival Expectancy ML',
    subtitle: 'Clinical Prognosis & Survival Factor Regression Modeling',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'rose',
    metricBadge: 'Healthcare ML',
    description:
      'Clinical machine learning study estimating cancer patient survival expectancy from demographic, medical, and lifestyle indicators while surfacing key prognostic drivers.',
    highlights: [
      'Feature correlation analysis across clinical and demographic health markers',
      'Regression modeling with interpretable feature weights for healthcare prognosis',
    ],
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'Linear Regression'],
    githubUrl: 'https://github.com/GaneshNair007/-Cancer-Patient-Lifetime-Prediction-using-Machine-Learning',
  },
  {
    id: 'basic-ml-projects',
    name: 'Basic-Machine-Learning-Projects',
    title: 'End-to-End ML Foundations Suite',
    subtitle: 'Solar Power Prediction & Core Supervised Learning Workflows',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'emerald',
    metricBadge: 'Core ML Pipelines',
    description:
      'Collection of end-to-end supervised ML notebooks covering data cleaning, EDA, feature selection, model training, and evaluation — including Solar Power Generation prediction.',
    highlights: [
      'Structured workflow from raw messy datasets to validated regression/classification baselines',
      'Solar energy output forecasting benchmarked across clean feature pipelines',
    ],
    stack: ['Python', 'Jupyter', 'Scikit-Learn', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/GaneshNair007/Basic-Machine-Learning-Projects',
  },
  {
    id: 'eda-from-scratch',
    name: 'EDA-From-Scratch',
    title: 'EDA From Scratch (9-Lab Series)',
    subtitle: 'Data Acquisition, Outlier Detection, Encoding & Smart City Traffic EDA',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'indigo',
    metricBadge: '9 Structured Labs',
    description:
      'Nine progressive exploratory data analysis labs spanning real-world data acquisition, banking fraud outlier detection, categorical encoding, and multivariate smart-city traffic analysis.',
    highlights: [
      'Banking & finance anomaly/outlier detection labs',
      'Univariate, bivariate, and multivariate smart-city traffic EDA pipelines',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'EDA'],
    githubUrl: 'https://github.com/GaneshNair007/EDA-From-Scratch',
  },
  {
    id: 'sales-dashboard-bi',
    name: '-Sales-Analysis-Dashboard-2013-2014-',
    title: 'Sales Intelligence Dashboard',
    subtitle: 'Power BI & DAX Multi-Region Revenue & Seasonal Profit Analytics',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Power BI',
    stars: 0,
    accent: 'amber',
    metricBadge: 'Power BI · DAX',
    description:
      'Executive Power BI analytics dashboard modeling 2013–2014 sales performance across regions, seasonal monthly trends, and product category margins using custom DAX measures.',
    highlights: [
      'Interactive regional drilldowns and seasonal trend decomposition',
      'Custom DAX KPI modeling for profit margin and category contribution',
    ],
    stack: ['Power BI', 'DAX', 'Data Modeling', 'Analytics'],
    githubUrl: 'https://github.com/GaneshNair007/-Sales-Analysis-Dashboard-2013-2014-',
  },
  {
    id: 'boston-housing',
    name: 'boston-housing-statitics-',
    title: 'Boston Housing Statistical Study',
    subtitle: 'Spatial, Environmental & Age-Factor Price Regression Analysis',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accent: 'violet',
    metricBadge: 'Statistical Inference',
    description:
      'Statistical hypothesis testing and data-driven housing valuation study examining Charles River proximity, property age distributions, and air pollution impacts on pricing.',
    highlights: [
      'Hypothesis testing for spatial proximity premiums and environmental elasticity',
      'Clear statistical visualizations for urban pricing insights',
    ],
    stack: ['Python', 'Statistics', 'Pandas', 'SciPy'],
    githubUrl: 'https://github.com/GaneshNair007/boston-housing-statitics-',
  },
  {
    id: 'linear-algebra-c',
    name: 'LINEAR-ALGEBRA-MATRIX-OPERATION-',
    title: 'Linear Algebra Matrix Engine in C',
    subtitle: '2D Array Matrix Multiplication, Determinant, Trace & 3×3 Inverse',
    category: 'C & Foundations',
    featured: false,
    year: '2026',
    language: 'C',
    stars: 0,
    accent: 'cyan',
    metricBadge: 'Pure C · Zero Deps',
    description:
      'Menu-driven C systems utility implementing foundational linear algebra computations from scratch — matrix multiplication, transpose, 2×2 determinant, trace, and 3×3 matrix inversion.',
    highlights: [
      'Implemented memory-safe 2D matrix arithmetic and modular C functions from first principles',
      'Core mathematical building blocks underpinning neural network tensor ops',
    ],
    stack: ['C', 'Linear Algebra', 'Algorithms', 'Memory Layout'],
    githubUrl: 'https://github.com/GaneshNair007/LINEAR-ALGEBRA-MATRIX-OPERATION-',
  },
  {
    id: 'first-project-heart',
    name: 'first-project',
    title: 'Heart Disease Risk Predictor',
    subtitle: 'Interactive Streamlit Clinical Risk Scoring App',
    category: 'C & Foundations',
    featured: false,
    year: '2026',
    language: 'Python',
    stars: 0,
    accent: 'rose',
    metricBadge: 'Streamlit Health App',
    description:
      'Interactive Python & Streamlit cardiovascular risk estimator evaluating age, blood pressure, cholesterol, and lifestyle factors into validated 0–100% risk bands.',
    highlights: [
      'Strict input boundary validation preventing invalid clinical entries',
      'Categorizes Low, Moderate, and High risk tiers with symptom guidance',
    ],
    stack: ['Python', 'Streamlit', 'Data Validation'],
    githubUrl: 'https://github.com/GaneshNair007/first-project',
  },
  {
    id: 'heart-risk-cli',
    name: 'Heart-Disease-Risk-Calculator',
    title: 'Heart Risk CLI Engine',
    subtitle: 'Deterministic Clinical Parameter Scoring CLI (First Open-Source Repo)',
    category: 'C & Foundations',
    featured: false,
    year: '2025',
    language: 'Python',
    stars: 0,
    accent: 'amber',
    metricBadge: '2025 Origin Repo',
    description:
      'Command-line health risk scoring engine analyzing blood pressure, cholesterol, glucose, heart rate, smoking, and exercise metrics — marking the start of the GitHub engineering journey.',
    highlights: [
      'Multi-parameter rule-based risk stratification (0–100%)',
      'Clean CLI profiling workflow with zero external dependencies',
    ],
    stack: ['Python', 'CLI', 'Healthcare Logic'],
    githubUrl: 'https://github.com/GaneshNair007/Heart-Disease-Risk-Calculator',
  },
];
