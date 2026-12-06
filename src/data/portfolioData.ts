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
  accentHex: string;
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
  role: 'AI Systems Architect and Full-Stack Engineer',
  education: 'B.Tech in Artificial Intelligence and Machine Learning at Symbiosis Institute of Technology (SIT), Pune',
  location: 'Pune, India',
  coordinates: '18.5204° N, 73.8567° E',
  email: 'nairganesh134@gmail.com',
  github: 'https://github.com/GaneshNair007',
  linkedin: 'https://www.linkedin.com/in/ganesh-nair-8ab1a5378/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/232020027?v=4',
  intro:
    "I'm a B.Tech AI and ML student in Pune building multi-agent backends, edge computer vision models, and full-stack web apps. I care about code you can test, verify, and run on a clean clone without magic.",
  storyParagraphs: [
    "Most student AI demos fall apart the second you turn off the mock data or run pytest. I try to build the opposite: backends where deterministic rules gate model output, and where an audit log actually tells you what happened.",
    "At Symbiosis Institute of Technology, most of my time goes into Python asyncio runtimes, FastMCP servers, and quantized PyTorch vision pipelines. On my laptop's RTX 4050, I test local voice and small language models before routing anything to cloud APIs.",
    "Outside class, I ship in hackathons like Smart India Hackathon and PCCOE, and I'm preparing open-source contributions aimed at Google Summer of Code 2027."
  ],
  stats: [
    { label: 'Public repositories', value: '25' },
    { label: 'Live deployments', value: '7' },
    { label: 'Jarvis agent graph', value: '105' },
    { label: 'Target program', value: 'GSoC 2027' },
  ],
};

export const PHOTO_SLOTS = [
  {
    id: 'portrait-primary',
    label: 'Portrait',
    caption: 'Ganesh Nair, Pune',
    src: 'https://avatars.githubusercontent.com/u/232020027?v=4',
    localDropPath: 'public/photos/portrait.jpg',
  },
  {
    id: 'hackathon-stage',
    label: 'Hackathon photo slot',
    caption: 'Add public/photos/hackathon.jpg to display a hackathon or demo photo here.',
    src: '',
    localDropPath: 'public/photos/hackathon.jpg',
  },
  {
    id: 'lab-setup',
    label: 'Workstation slot',
    caption: 'Add public/photos/workspace.jpg to display your desk or hardware setup.',
    src: '',
    localDropPath: 'public/photos/workspace.jpg',
  },
];

export const ENGINEERING_FOCUS = [
  {
    code: '01',
    title: 'Async Python and FastAPI backends',
    detail:
      'Non-blocking event loops, WebSocket relay state, WebRTC audio pipelines, and SQLite in WAL mode.',
    tools: 'Python 3.12 · Asyncio · FastAPI · WebRTC · SQLite WAL',
  },
  {
    code: '02',
    title: 'Multi-agent routing and FastMCP',
    detail:
      'DAG task scheduling with three routing tiers: regex fast-paths, local quantized SLMs, and cloud models only when needed.',
    tools: 'FastMCP · LiteLLM · ChromaDB · Groq · Gemini',
  },
  {
    code: '03',
    title: 'Edge computer vision',
    detail:
      'Pre-flight OpenCV quality checks paired with INT8 MobileNetV3, YOLOv8, and ResNet-18 models that run on modest hardware.',
    tools: 'PyTorch 2.6 · YOLOv8 · OpenCV · MobileNetV3 INT8',
  },
  {
    code: '04',
    title: 'Verification and security boundaries',
    detail:
      'Pytest suites, AES-256-GCM credential vaults, Presidio PII redaction, and append-only Merkle logs.',
    tools: 'Pytest · AES-256-GCM · Presidio DLP · Merkle Trees',
  },
];

export const TECH_STACK = [
  { group: 'Languages', items: ['Python 3.12+', 'TypeScript', 'JavaScript', 'C', 'SQL', 'Bash'] },
  { group: 'ML and Vision', items: ['PyTorch', 'YOLOv8', 'OpenCV', 'Transformers', 'Scikit-Learn', 'ChromaDB', 'LiteLLM'] },
  { group: 'Frontend and 3D', items: ['React 19', 'Next.js 14', 'Three.js / R3F', 'GSAP', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Infra and Data', items: ['FastAPI', 'FastMCP', 'WebSockets', 'MediaMTX', 'SQLite WAL', 'PostgreSQL', 'Redis', 'Docker'] },
];

export const GSOC_TARGETS = [
  {
    org: 'Python Software Foundation (PSF)',
    focus: 'Asyncio runtime ergonomics, core standard library tooling, and packaging workflows.',
  },
  {
    org: 'NumFOCUS',
    focus: 'Numerical array performance and scientific Python tooling across NumPy, SciPy, and Pandas.',
  },
  {
    org: 'Red Hen Lab',
    focus: 'Multimodal audio/video parsing, speech feature extraction, and computer vision indexing.',
  },
  {
    org: 'TensorFlow / Keras / SymPy',
    focus: 'Model quantization, graph compilation, and symbolic computation pipelines.',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'jarvis',
    name: 'Jarvis',
    title: 'Project JARVIS',
    subtitle: 'Local-first personal AI OS with 105-agent DAG and 10-layer security shield',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#ff4d29',
    metricBadge: '105 agents · 87 pytest passed',
    description:
      'A personal AI runtime that schedules 105 specialized micro-agents across five divisions while keeping secrets behind AES-256-GCM encryption, Presidio redaction, and a fail-closed cloud router.',
    highlights: [
      'DAG task scheduler coordinating Recon, Analysis, Scaffolding, DevOps, and Dispatch agents',
      '10-layer security pipeline with AES-256-GCM vault, Presidio DLP redaction, and append-only Merkle ledger',
      'Local Kokoro-TTS and Faster-Whisper voice inference running on an NVIDIA RTX 4050 (6GB)',
    ],
    stack: ['Python 3.12', 'FastAPI', 'AES-256-GCM', 'Presidio DLP', 'Kokoro-TTS', 'Faster-Whisper'],
    githubUrl: 'https://github.com/GaneshNair007/Jarvis',
  },
  {
    id: 'switch-ai',
    name: 'switch-AI',
    title: 'Ship Court HQ (switch-AI)',
    subtitle: 'Collaborative multi-agent decision room on the Switch protocol',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 2,
    accentHex: '#e8b931',
    metricBadge: '2 GitHub stars · 137 Python tests',
    description:
      'Your AI teammates investigate evidence together and argue trade-offs; you make the final call. Built around the official Switch protocol with Groq inference and 137 local tests.',
    highlights: [
      '137 passing local Python tests covering multi-agent investigation state',
      'Shared-evidence workflow that surfaces disagreements instead of hiding them',
      'MIT-licensed Switch protocol integration with Groq backend',
    ],
    stack: ['Python', 'Switch Protocol', 'Groq', 'Pytest', 'Asyncio'],
    githubUrl: 'https://github.com/GaneshNair007/switch-AI',
  },
  {
    id: 'cortex-cloud-autopilot',
    name: 'CORTEX-CLOUD-AUTOPILOT-',
    title: 'CORTEX Cloud Autopilot',
    subtitle: 'Policy-gated incident control plane and React operations console',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#3b82f6',
    metricBadge: 'Live on Vercel',
    description:
      'Pairs a React operations console with a Python incident plane that gathers evidence, drafts a remediation, checks deterministic policy rules, and verifies post-action telemetry.',
    highlights: [
      'Context retrieval engine paired with deterministic policy enforcement before any action runs',
      'Executable local service sandbox with transparent integration scope',
      'Live animated React console deployed at cortex-cloud-autopilot.vercel.app',
    ],
    stack: ['Python', 'React', 'FastAPI', 'Policy Engine', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/CORTEX-CLOUD-AUTOPILOT-',
    liveUrl: 'https://cortex-cloud-autopilot.vercel.app',
  },
  {
    id: 'nayan',
    name: 'nayan-',
    title: 'NAYAN Urban Safety',
    subtitle: 'YOLOv8 emergency green-corridor dispatch and traffic vision',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accentHex: '#f59e0b',
    metricBadge: 'Live on Vercel · YOLOv8',
    description:
      'Processes traffic camera feeds to spot congestion bottlenecks and clear emergency vehicle corridors using custom YOLOv8 weights, PyTorch CUDA inference, and a React 19 dashboard.',
    highlights: [
      'Custom YOLOv8 India V2 model trained for 40 epochs on PyTorch 2.6 CUDA',
      'FastAPI 1.0 inference server driving live intersection priority states',
      'React 19.2 monitoring interface hosted on Vercel',
    ],
    stack: ['YOLOv8', 'PyTorch 2.6', 'FastAPI', 'React 19', 'OpenCV'],
    githubUrl: 'https://github.com/GaneshNair007/nayan-',
    liveUrl: 'https://nayan-lovat.vercel.app',
  },
  {
    id: 'agrikavach',
    name: 'AgriKavach-Crop-Disease-AI',
    title: 'AgriKavach',
    subtitle: 'Edge crop leaf diagnostics with OpenCV gatekeeper and INT8 MobileNetV3',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accentHex: '#22c55e',
    metricBadge: 'Live on Vercel · SIH PS4',
    description:
      'Two-part crop pathology tool built for Smart India Hackathon PS4. An OpenCV pre-flight check filters bad lighting or blur before an INT8-quantized MobileNetV3 model runs.',
    highlights: [
      'OpenCV gatekeeper catches blurry or poorly framed leaf photos before inference',
      'INT8 MobileNetV3 keeps memory and compute low enough for rural hardware',
      'Mobile-first React + Tailwind interface with bottom-reachable controls',
    ],
    stack: ['PyTorch', 'MobileNetV3 INT8', 'OpenCV', 'FastAPI', 'React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/GaneshNair007/AgriKavach-Crop-Disease-AI',
    liveUrl: 'https://agri-kavach-crop-disease-ai.vercel.app',
  },
  {
    id: 'vostok-onion-grading',
    name: 'Onion-grading-deeplearning-SIH-',
    title: 'VOSTOK Onion Grading',
    subtitle: 'Procurement-grade produce inspection with explicit uncertainty (SIH26031)',
    category: 'Computer Vision',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#ef4444',
    metricBadge: 'Live on Vercel · SIH26031',
    description:
      'Built around three constraints: no black-box predictions, no fabricated dataset labels, and a clean-clone reproducibility smoke test enforced by CI.',
    highlights: [
      'Returns explicit uncertainty instead of guessing when confidence falls outside policy',
      'Trained strictly on verified tracked dataset labels with full documentation',
      'Two-tier inspection web client deployed on Vercel',
    ],
    stack: ['Python', 'Deep Learning', 'Computer Vision', 'Pytest', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/Onion-grading-deeplearning-SIH-',
    liveUrl: 'https://onion-grading-deeplearning-sih.vercel.app',
  },
  {
    id: 'aura',
    name: 'AURA',
    title: 'AURA Technical Assessor',
    subtitle: 'Adaptive technical interviewer powered by FastMCP and Dreamer-Critic agents',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    isFork: true,
    accentHex: '#a855f7',
    metricBadge: 'FastMCP · Dual-Agent',
    description:
      'Tracks a candidate across a 31-day curriculum to ask grounded follow-up questions rather than static trivia, using a Dreamer and Critic split over FastMCP.',
    highlights: [
      'Separates question generation (Dreamer) from technical answer verification (Critic)',
      'FastMCP protocol backend prevents fabricated scoring metrics',
      'Adapts question difficulty from observed curriculum gaps',
    ],
    stack: ['FastMCP', 'Python', 'TypeScript', 'Multi-Agent', 'RAG'],
    githubUrl: 'https://github.com/GaneshNair007/AURA',
  },
  {
    id: 'calmqueue',
    name: 'calmqueue',
    title: 'CalmQueue',
    subtitle: 'Local-first open-weight notification priority filter',
    category: 'AI & Agents',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#10b981',
    metricBadge: 'Live Demo · Hacktoberfest 2026',
    description:
      'Compresses 28 noisy daily notifications into 3 action items using local open-weight models, keeping message payloads off external cloud servers.',
    highlights: [
      'Zero cloud egress; priority scoring runs on local open-weight models',
      'Built and shipped for Hacktoberfest 2026 (Week 3: Slow and Steady)',
      'Interactive demo hosted on GitHub Pages',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Local SLM', 'GitHub Pages'],
    githubUrl: 'https://github.com/GaneshNair007/calmqueue',
    liveUrl: 'https://ganeshnair007.github.io/calmqueue/',
  },
  {
    id: 'carbonerra-pccoe',
    name: 'PCCOE-HACKATHON',
    title: 'Carbonerra Savings Lab',
    subtitle: 'Network transfer waste audit and CI weight-regression guard',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    accentHex: '#84cc16',
    metricBadge: 'PCCOE Hackathon',
    description:
      'Links measured browser transfer waste directly to source changes, checks that the user task still passes with fewer bytes, and blocks regressions in release pipelines.',
    highlights: [
      'Seven-stage workflow from byte measurement to release regression gates',
      'Ties network payload telemetry directly to reviewable TypeScript diffs',
    ],
    stack: ['TypeScript', 'Web Performance', 'CI/CD', 'Telemetry'],
    githubUrl: 'https://github.com/GaneshNair007/PCCOE-HACKATHON',
  },
  {
    id: 'quantum-rescue',
    name: 'ibm-x-quantum-computing-',
    title: 'QuantumRescue',
    subtitle: 'Classical-quantum disaster routing with ResNet-18, VQNN, and OR-Tools',
    category: 'Quantum & Security',
    featured: true,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#6366f1',
    metricBadge: 'QAOA · VQNN · CP-SAT',
    description:
      'Connects CUDA-accelerated ResNet-18 damage features with variational quantum neural networks and benchmarks Google OR-Tools CP-SAT routing against parameterized QAOA circuits.',
    highlights: [
      'ResNet-18 visual feature extraction feeding variational quantum classifiers',
      'Side-by-side benchmarks comparing OR-Tools CP-SAT and parameterized QAOA',
    ],
    stack: ['Python 3.12', 'Qiskit / QAOA', 'PyTorch ResNet-18', 'Google OR-Tools'],
    githubUrl: 'https://github.com/GaneshNair007/ibm-x-quantum-computing-',
  },
  {
    id: 'voxbento',
    name: 'voxbento',
    title: 'Voxbento',
    subtitle: 'Browser-first live event interpretation over WebRTC and MediaMTX',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    isFork: true,
    accentHex: '#06b6d4',
    metricBadge: 'Live at voxbento.com',
    description:
      'Zero-install browser booth for simultaneous interpreters. Streams live floor video via Jitsi and pushes translated audio over WebRTC WHIP, MediaMTX, and WHEP.',
    highlights: [
      'WebRTC WHIP to MediaMTX to WHEP audio broadcast with sub-second latency',
      'WebSocket booth state handling active interpreters, relay handoff, and chat',
    ],
    stack: ['WebRTC', 'WHIP / WHEP', 'MediaMTX', 'WebSockets', 'Jitsi'],
    githubUrl: 'https://github.com/GaneshNair007/voxbento',
    liveUrl: 'https://voxbento.com',
  },
  {
    id: 'h2s-monitor-sih',
    name: 'SIH',
    title: 'H2S Monitor Platform',
    subtitle: 'Next.js 14 workforce cumulative Hydrogen Sulfide exposure tracker',
    category: 'Full-Stack & Cloud',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    accentHex: '#fb923c',
    metricBadge: 'Next.js 14 · SIH',
    description:
      'Role-separated dashboard for Shift Managers and Workers tracking passive cumulative H2S exposure from colorimetric wristbands using honest ppm-hour intervals.',
    highlights: [
      'Reports calibrated exposure ranges (such as 4.8 to 6.2 ppm*h) instead of false single-number precision',
      'Optical scan confidence scoring and multi-shift worker exposure history',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Colorimetric CV', 'Tailwind CSS'],
    githubUrl: 'https://github.com/GaneshNair007/SIH',
  },
  {
    id: 'agentic-ops',
    name: 'agentic_ops',
    title: 'Agentic Ops Control Plane',
    subtitle: 'L2-guarded cloud operations UI and SHA audit ledger',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'TypeScript',
    stars: 0,
    isFork: true,
    accentHex: '#38bdf8',
    metricBadge: 'Live on Vercel',
    description:
      'Operations frontend displaying live health telemetry, L2 safety policy gates, evaluation benchmarks, and an inspectable SHA audit ledger.',
    highlights: [
      'Blocks unapproved autonomous remediations at the policy layer',
      'Interactive benchmark and audit trail inspection UI',
    ],
    stack: ['TypeScript', 'React', 'Policy Guardrails', 'Vercel'],
    githubUrl: 'https://github.com/GaneshNair007/agentic_ops',
    liveUrl: 'https://agentic-ops-mauve.vercel.app',
  },
  {
    id: 'lord-job-atlas',
    name: 'lord',
    title: 'Job Atlas & Signal Engine',
    subtitle: 'Force-field map dashboard with payload diffing and self-healing checks',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'JavaScript',
    stars: 0,
    accentHex: '#c084fc',
    metricBadge: 'Map Dashboard',
    description:
      'Signal mapping interface with a payload diff viewer, pipeline health diagnostics, and a custom canvas force-field background.',
    highlights: [
      'Self-healing pipeline engine detecting structural payload drift',
      'Interactive map dashboard paired with a live signal drawer',
    ],
    stack: ['TypeScript', 'JavaScript', 'Python', 'Canvas'],
    githubUrl: 'https://github.com/GaneshNair007/lord',
  },
  {
    id: 'cinetrack-netflix',
    name: 'NETFLIX-RECOMMENDATION-SYSTEM',
    title: 'CineTrack Recommendation Engine',
    subtitle: 'FastAPI + React + TF-IDF cosine similarity movie tracker',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#e11d48',
    metricBadge: 'Live on Vercel',
    description:
      'Movie discovery and tracking app driven by a FastAPI TF-IDF cosine similarity ranker and a React + Vite client.',
    highlights: [
      'Content-based ranking built with TF-IDF vectors and cosine similarity',
      'Production frontend deployed on Vercel',
    ],
    stack: ['FastAPI', 'React', 'Vite', 'Scikit-Learn', 'TF-IDF'],
    githubUrl: 'https://github.com/GaneshNair007/NETFLIX-RECOMMENDATION-SYSTEM',
    liveUrl: 'https://netflix-recommendation-system-azure.vercel.app',
  },
  {
    id: 'nids-cyber',
    name: 'Network-Intrusion-Detection-System-Project',
    title: 'Network Intrusion Detection',
    subtitle: 'SVM and unsupervised anomaly detection on network traffic',
    category: 'Quantum & Security',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#f97316',
    metricBadge: 'Security ML',
    description:
      'Cybersecurity notebook comparing supervised Support Vector Machines against unsupervised anomaly detectors after StandardScaler preprocessing and traffic EDA.',
    highlights: [
      'Feature scaling and correlation analysis across malicious traffic classes',
      'Benchmarked supervised SVM versus unsupervised anomaly detection',
    ],
    stack: ['Python', 'Scikit-Learn', 'SVM', 'Pandas'],
    githubUrl: 'https://github.com/GaneshNair007/Network-Intrusion-Detection-System-Project',
  },
  {
    id: 'internship-matcher',
    name: 'internship-matcher',
    title: 'Internship Skill Matcher',
    subtitle: 'Pandas skill-match scoring and radar gap charts',
    category: 'Full-Stack & Cloud',
    featured: false,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#0ea5e9',
    metricBadge: 'Streamlit App',
    description:
      'Scores student technical profiles against internship requirements from companies such as Zscaler, Amazon, Visa, and Snowflake, rendering skill gaps on a radar chart.',
    highlights: [
      'Weighted Pandas skill-matching engine with age-verification gate',
      'Interactive radar plot exposing missing role skills',
    ],
    stack: ['Python', 'Pandas', 'Streamlit'],
    githubUrl: 'https://github.com/GaneshNair007/internship-matcher',
  },
  {
    id: 'cancer-lifetime-ml',
    name: '-Cancer-Patient-Lifetime-Prediction-using-Machine-Learning',
    title: 'Cancer Survival Expectancy ML',
    subtitle: 'Clinical prognosis regression across demographic and health features',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#f43f5e',
    metricBadge: 'Healthcare ML',
    description:
      'Trains linear regression models on clinical, demographic, and lifestyle indicators to estimate survival expectancy and surface high-weight prognostic variables.',
    highlights: [
      'Feature correlation study across clinical survival indicators',
      'Interpretable regression weights for medical prognosis analysis',
    ],
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'Linear Regression'],
    githubUrl: 'https://github.com/GaneshNair007/-Cancer-Patient-Lifetime-Prediction-using-Machine-Learning',
  },
  {
    id: 'basic-ml-projects',
    name: 'Basic-Machine-Learning-Projects',
    title: 'End-to-End ML Baselines',
    subtitle: 'Solar power generation forecasting and supervised workflows',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#10b981',
    metricBadge: 'ML Notebooks',
    description:
      'End-to-end supervised learning notebooks covering cleaning, feature selection, and evaluation, anchored by a Solar Power Generation prediction pipeline.',
    highlights: [
      'Full cleaning-to-evaluation workflow on raw energy datasets',
      'Solar generation output prediction baseline',
    ],
    stack: ['Python', 'Jupyter', 'Scikit-Learn', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/GaneshNair007/Basic-Machine-Learning-Projects',
  },
  {
    id: 'eda-from-scratch',
    name: 'EDA-From-Scratch',
    title: 'EDA From Scratch (9 Labs)',
    subtitle: 'Outlier detection, encoding, and multivariate smart-city traffic EDA',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#818cf8',
    metricBadge: '9 Structured Labs',
    description:
      'Nine exploratory data analysis notebooks covering real-world data acquisition, banking fraud outlier detection, categorical encoding, and smart-city traffic analysis.',
    highlights: [
      'Banking and finance outlier detection notebooks',
      'Univariate, bivariate, and multivariate smart-city traffic analysis',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
    githubUrl: 'https://github.com/GaneshNair007/EDA-From-Scratch',
  },
  {
    id: 'sales-dashboard-bi',
    name: '-Sales-Analysis-Dashboard-2013-2014-',
    title: 'Sales Intelligence Dashboard',
    subtitle: 'Power BI and DAX multi-region revenue analytics (2013 to 2014)',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Power BI',
    stars: 0,
    accentHex: '#eab308',
    metricBadge: 'Power BI · DAX',
    description:
      'Power BI dashboard tracking 2013 to 2014 regional revenue, seasonal sales swings, and product category profitability through custom DAX measures.',
    highlights: [
      'Regional drilldowns and monthly seasonality tracking',
      'Custom DAX KPIs for profit margin attribution',
    ],
    stack: ['Power BI', 'DAX', 'Data Modeling'],
    githubUrl: 'https://github.com/GaneshNair007/-Sales-Analysis-Dashboard-2013-2014-',
  },
  {
    id: 'boston-housing',
    name: 'boston-housing-statitics-',
    title: 'Boston Housing Statistical Study',
    subtitle: 'Hypothesis testing on Charles River proximity, property age, and air quality',
    category: 'ML & Data Science',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    stars: 0,
    accentHex: '#a78bfa',
    metricBadge: 'Statistics',
    description:
      'Statistical analysis of the Boston Housing dataset testing how river proximity, building age, and pollution levels correlate with median property values.',
    highlights: [
      'Hypothesis tests on spatial premiums and environmental elasticity',
      'Distribution plots across property age cohorts',
    ],
    stack: ['Python', 'Statistics', 'Pandas', 'SciPy'],
    githubUrl: 'https://github.com/GaneshNair007/boston-housing-statitics-',
  },
  {
    id: 'linear-algebra-c',
    name: 'LINEAR-ALGEBRA-MATRIX-OPERATION-',
    title: 'Linear Algebra Engine in C',
    subtitle: 'Matrix multiplication, 2x2 determinant, trace, and 3x3 inverse from scratch',
    category: 'C & Foundations',
    featured: false,
    year: '2026',
    language: 'C',
    stars: 0,
    accentHex: '#94a3b8',
    metricBadge: 'Pure C',
    description:
      'Menu-driven C utility implementing 2D array matrix addition, subtraction, multiplication, transpose, 2x2 determinant, trace, and 3x3 inversion without external libraries.',
    highlights: [
      'Clean 2D array memory indexing and modular C functions',
      'Implements core linear algebra primitives used in neural net layers',
    ],
    stack: ['C', 'Linear Algebra', 'Algorithms'],
    githubUrl: 'https://github.com/GaneshNair007/LINEAR-ALGEBRA-MATRIX-OPERATION-',
  },
  {
    id: 'first-project-heart',
    name: 'first-project',
    title: 'Heart Disease Risk Predictor',
    subtitle: 'Streamlit clinical risk scoring app (0 to 100% bands)',
    category: 'C & Foundations',
    featured: false,
    year: '2026',
    language: 'Python',
    stars: 0,
    accentHex: '#fb7185',
    metricBadge: 'Streamlit',
    description:
      'Interactive Python and Streamlit calculator scoring patient age, blood pressure, and cholesterol into Low, Moderate, and High risk tiers with strict input checks.',
    highlights: [
      'Input validation guards prevent out-of-range patient entries',
      'Maps clinical inputs into Low, Moderate, and High risk categories',
    ],
    stack: ['Python', 'Streamlit', 'Validation'],
    githubUrl: 'https://github.com/GaneshNair007/first-project',
  },
  {
    id: 'heart-risk-cli',
    name: 'Heart-Disease-Risk-Calculator',
    title: 'Heart Risk CLI Engine',
    subtitle: 'Deterministic CLI risk calculator (2025 origin repo)',
    category: 'C & Foundations',
    featured: false,
    year: '2025',
    language: 'Python',
    stars: 0,
    accentHex: '#f59e0b',
    metricBadge: '2025 Origin',
    description:
      'Command-line tool evaluating blood pressure, cholesterol, glucose, heart rate, smoking, and exercise habits into a 0 to 100% score.',
    highlights: [
      'Multi-parameter rule engine with zero third-party dependencies',
      'First public repository on GitHub',
    ],
    stack: ['Python', 'CLI', 'Rule Engine'],
    githubUrl: 'https://github.com/GaneshNair007/Heart-Disease-Risk-Calculator',
  },
];
