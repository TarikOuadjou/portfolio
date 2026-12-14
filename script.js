/* Portfolio data: edit this section to personalize the site. */
const profile = {
  name: "Tarik Ouadjou",
  role: "Data Science and Machine Learning Student",
  headline: "CentraleSupélec & MVA student",
  availability: "Open to a 6-month internship",
  bio: "Machine learning & AI enthusiast",
  cv: "./Tarik_Ouadjou_CV.pdf",
  photo: "./photo.jpg", // profile picture in the top-left corner; the initials show if the file is missing
  email: "tarikouadjou@gmail.com",
  github: "https://github.com/tarikouadjou",
  linkedin: "https://www.linkedin.com/in/tarik-ouadjou-6b61a6292/"
};

const education = [
  { period: "Sept. 2026 — Present", title: "Master 2 — Mathematics, Vision and Learning (Double Degree)", place: "ENS Paris-Saclay — MVA", details: ["Research-oriented master's degree focused on machine learning and artificial intelligence", "Focus: machine learning, statistical learning and optimization"], coursework: ["Foundations of Large Language Models (LLMs)", "Probabilistic and Graphical Models", "Deep Learning", "Reinforcement Learning", "AI & Environment", "Graph Neural Networks (GNN)"] },
  { period: "Sept. 2023 — Present", title: "Engineering Degree", place: "CentraleSupélec", details: ["Generalist engineering training with a broad foundation in science and technology", "Specialization: SDI — Data and Information Sciences", "Minor: Responsible and Sustainable Innovation", "Master 1 in Fundamental Mathematics at Université Paris-Saclay, pursued in parallel"], coursework: {
    "Mathematics": ["Measure theory", "Advanced probability", "Partial differential equations", "Stochastic integration", "Harmonic analysis", "Algebra (M1)", "Mathematics for Machine Learning (M1)"],
    "Physics": ["Quantum and statistical physics", "Continuum mechanics", "Electronic systems"],
    "Computer Science": ["Python programming", "Parallel Big Data processing infrastructure", "Large-scale distributed optimization and computing"],
      "Data & Information Sciences": ["Statistics and learning", "Signal processing", "Optimization", "Machine learning", "Deep learning (Theoretical & Practice)", "Large-scale distributed optimization and computing", "High-dimensional modeling", "Optimization for computer vision", "Reinforcement learning", "AI for the environment", "Image Processing (M1)"],
    "Business, Law & Sustainability": ["Corporate finance", "Law", "Economics", "Go-to-market strategy", "Life cycle assessment (LCA)", "Project management"]
  } },
  { period: "Sept. 2021 — Aug. 2023", title: "MP2I–MPI* — Preparatory Class for Grandes Écoles", place: "Lycée Descartes — CPGE", details: ["Two highly intensive years preparing for the French competitive entrance examinations to engineering schools", "Mathematics: analysis, algebra and probability", "Computer science: theoretical foundations of computation, logic and proofs, algorithms and complexity, data structures and programming"] }
];

const skills = [
  { category: "Programming & tools", items: ["Python", "C", "C++", "LaTeX", "SQL", "Excel", "Slurm", "Linux"] },
  { category: "Languages", items: ["French (native)", "English (C1)"] },
  { category: "Personal traits", items: ["Methodical", "Curious", "Enthusiastic", "Synthetic", "Autonomous"] }
];

// Topics shown in "About me".
const topics = [
  { icon: "llm", label: "Large Language Models" },
  { icon: "probability", label: "Probabilistic ML" },
  { icon: "network", label: "Deep Learning" },
  { icon: "timeseries", label: "Time Series Forecasting" }
];

const interests = [
  { icon: "running", label: "Running" },
  { icon: "belt", label: "Brazilian Jiu-Jitsu" },
  { icon: "cooking", label: "Cooking" }
];

const projects = [
  { date: "2026-12", dateLabel: "Ongoing", title: "Foundation Models for Histopathology Registration", tags: ["Learning", "Deep Learning", "Health"], description: "Final study project with INSERM: benchmarking and improving pathology foundation models for H&E/IHC landmark matching.", report: "Final study project with the Cancer Data Science Unit (INSERM) and CentraleSupélec.\n\nThe same tumour tissue is often stained in two different ways (H&E and IHC), and the two images have to be aligned. To do this, we match landmarks between the two images using embeddings from pathology foundation models.\n\nThe project benchmarks these foundation models on landmark matching and works on improving their embeddings.", reportUrl: "", reportInProgress: true, github: "", githubInProgress: true },
  { date: "2026-11", title: "Automated Boat Segmentation for Insurance Pricing", award: "1st place", tags: ["Learning", "Machine Learning"], description: "Bain & Company × April hackathon: assigning insurance pricing segments to new boat models.", report: "Hackathon organised by Bain & Company and April: the goal was to assign a pricing segment to new boat models.\n\nThe approach started from domain knowledge, with simple and interpretable segmentation rules. On top of that, an ML and LLM pipeline combined a boat database with web-sourced data: XGBoost handled most boats, and an LLM agent using photos and web data took over the uncertain cases.\n\nIt reached 82% accuracy, and all 50 anomalies it flagged were confirmed by domain experts. The project won 1st place.", reportUrl: "", reportConfidential: true, github: "", githubConfidential: true },
  { date: "2026-11", title: "Paris Traffic Forecasting", tags: ["Learning", "Machine Learning"], description: "Forecasting Paris traffic up to 5 days ahead to help plan deliveries.", report: "Datathon organised by BCG X: predict traffic on Paris roads up to 5 days ahead, using 12 years of road-sensor data.\n\nSome sensors had missing values. We filled them with a model that guesses a road's traffic from the roads around it.\n\nOur forecasts cut the error by up to half compared with a simple baseline, and we turned them into a tool to help a delivery company plan its rounds.", reportUrl: "./report/BCGX_Datathon_Traffic_Forecasting.pdf", github: "https://github.com/TarikOuadjou/datathon_bgcx" },
  { id: "ska-datachallenge-3b", date: "2026-09", title: "SKA DataChallenge 3b", tags: ["Learning", "Modeling", "Deep Learning"], description: "Deep-learning-based Bayesian inference using fiducial values from SKA cosmological data.", report: "I am working on inferring the ionization fraction during the Epoch of Reionization from an observed 21-cm power spectrum.\n\nTo do this, we generate fiducial power spectra with 21cmFAST and use them to build the dataset.\n\nThe idea is then to use MCMC to infer the astrophysical parameters. The issue is that running 21cmFAST for every likelihood evaluation is too slow.\n\nWe are therefore building a deep learning surrogate model to reproduce the simulator much faster and make the inference practical.", reportUrl: "", reportConfidential: true, github: "https://github.com/TarikOuadjou/SkaData" },
  { date: "2024-06", title: "Energy Prediction", award: "1st place", tags: ["Learning", "Machine Learning"], description: "EDF Kaggle competition: forecasting the non-controllable electricity balance.", report: "A notebook based machine learning project proposed by EDF. The goal was to provide EDF with the amount of controllable energy to produce at each moment of the day, i.e. the consumption after removing the solar and wind production that cannot be controlled.\n\nTo do that, I built three different pipelines for consumption, solar production and wind production, and trained 48 different models, one for each time slot of the day. Each model was based on a GAM.\n\nThis was my first real introduction to machine learning, with very high-quality data, and most of the effort was focused on feature engineering and choosing the right ML model.", reportUrl: "./report/EI_EDF.pdf", github: "https://github.com/TarikOuadjou/Energy_Prediction" },
  { date: "2024-12", title: "A Basic Neural Network Built in C", tags: ["Learning", "Deep Learning"], description: "A basic neural network built from scratch in C.", report: "A basic neural network built entirely by myself in C, without any external library. The goal was to understand the architecture more deeply, from the forward pass to the training loop and inference process.\n\nAfter that, I used the model to try to recognize a handwritten number from a simple drawn input.", reportUrl: "", github: "https://github.com/TarikOuadjou/Number_IA" },
  { date: "2023-07", title: "Error Correcting Code", tags: ["Theory", "Modeling"], description: "Python implementation and experiments around error-correcting codes.", report: "From-scratch implementation of cyclic error-correcting codes in Python for image restoration.\n\nThe project focuses on the theoretical modeling and implementation of cyclic codes to ensure reliable data transmission over noisy channels.\n\nWe implemented from scratch in Python an algebraic encoder and a syndrome decoder, using integer bit-shifting to optimize polynomial arithmetic in F_2[X].\n\nThe method was then validated by restoring corrupted images.", reportUrl: "./report/Rapport_Code_Cyclique.pdf", github: "https://github.com/TarikOuadjou/Error_Correcting_Code" },
  { date: "2024-02", title: "3D DNA Plasmid Modeling", tags: ["Learning", "Machine Learning", "Health"], description: "From-scratch implementation of a genetic algorithm and simulated annealing for DNA.", report: "Project focused on the 3D circularization of DNA to address a biological objective while respecting the physical constraints of the model, including dinucleotide symmetries and continuity of junction angles.\n\nWe implemented from scratch in object-oriented Python two optimization metaheuristics: simulated annealing and a genetic algorithm.", reportUrl: "./report/Rapport_3DNA.pdf", github: "https://github.com/TarikOuadjou/3DNA" },
  { date: "2025-01", title: "Study of Differential Equations with Fractal Boundaries", tags: ["Theory", "Modeling"], description: "Research project on the Navier–Stokes equation with fractal boundary conditions.", report: "This project studies the Navier–Stokes equation on domains with fractal boundaries.\n\nThe idea is to define adapted operators, such as a normal derivative in the fractal setting, in order to build a meaningful formulation of the problem in irregular geometries.\n\nThe main objective is to prove existence and uniqueness of the solution. Once this is established, it becomes possible to design a numerical scheme that converges reliably toward the solution.\n\nI also wrote the report in LaTeX and explored the analytical framework behind these boundary conditions.", reportUrl: ["./report/Projet_Fluide_1A.pdf", "./report/Projet_Fluide_2A.pdf"], github: "" },
  { id: "edf-predictive-maintenance", date: "2026-01", title: "Predictive Maintenance for Nuclear Plant Sensors", tags: ["Learning", "Machine Learning", "Industry"], description: "Machine learning model to predict the health of nuclear power plant sensors for predictive maintenance.", report: "During the first part of my gap year at EDF, I built a model to predict the health of sensors across the French nuclear power fleet.\n\nA large part of the work was dealing with the data. It was spread across several internal systems, so I had to collect, combine and clean it before using it for training.\n\nI tested GAM, Random Forest and Linear Regression models. Because the data were noisy and only a small amount was labelled, Random Forest gave the most convincing results.\n\nI then packaged the solution as a Dash web app so maintenance teams could easily use it on site.", reportUrl: "./report/EDF_Sensor_Drift_Forecasting.pdf", github: "", githubConfidential: true }
];

const experience = [
  { period: "Feb. 2026 — July 2026", title: "Research Intern", place: "Sejong University — Seoul, South Korea", highlights: ["Developed a probabilistic machine learning pipeline for Bayesian inference on cosmological data to understand the Epoch of Reionization as part of the SKA Science Data Challenge.", "Awarded a competitive CentraleSupélec Foundation scholarship based on academic merit and research project relevance."], projectLink: "#project-ska-datachallenge-3b", skills: ["Python", "Deep learning", "High-performance computing"] },
  { period: "July 2025 — Jan. 2026", title: "Data Scientist Intern", place: "EDF — Saint-Denis, France", highlights: ["Conducted ad-hoc data analyses to support operational issues across nuclear power plants.", "Developed a predictive maintenance model for nuclear plant sensors, reducing required maintenance interventions by a factor of two."], projectLink: "#project-edf-predictive-maintenance", skills: ["Python", "Predictive maintenance", "Industrial data analysis", "Decision support"] },
  { period: "Dec. 2023 — Jan. 2025", title: "Secretary General", place: "OSER — Association for Equal Opportunities, Gif-sur-Yvette, France", highlights: ["Ensured statutory and legal compliance for an association with 60 members and a €75k annual budget.", "Managed the IT department and organized weekly tutoring sessions.", "Led a two-week preparation program for 20 high school students."], skills: ["Organization", "Pedagogy", "Writing", "Project management"] },
  { period: "Academic year 2023 — 2024", title: "Teaching Assistant", place: "CentraleSupélec — Gif-sur-Yvette, France", highlights: ["Taught applied mathematics to first-year students, covering PDEs, convergence, integration and probability."], skills: ["Pedagogy", "Organization", "Communication"] }
];

/* ------------------------------------------------------------------ */
/* Rendering: you normally don't need to edit below this line.         */
/* ------------------------------------------------------------------ */

// Two kinds of nav entries: sections of the home page, and separate pages.
const navItems = [
  { id: "about", label: "About", page: "home" },
  { id: "projects", label: "Projects", page: "projects" },
  { id: "resume", label: "Resume", page: "resume" },
  { id: "contact", label: "Contact", page: "home" }
];
const homeSections = navItems.filter(item => item.page === "home").map(item => item.id);

// Old hash routes still work (links shared before the redesign).
const hashAliases = { top: "home" };
// Anchors that live inside a separate page.
const pageAnchors = { experience: "resume", education: "resume" };

let activeTag = "All";
let lastFocused = null;
let currentPage = null;
let spy = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Line icons used in "About me" (topics and hobbies). Each one is drawn on a 24x24 grid.
const topicIcons = {
  llm: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12.5h5"/>',
  probability: '<path d="M2.5 19h19"/><path d="M2.5 17.5c3.5 0 5-2.5 6.5-6S11 6 12 6s1.5 2 3 5.5 3 6 6.5 6"/><circle cx="12" cy="6" r=".2"/>',
  network: '<circle cx="5" cy="7" r="1.8"/><circle cx="5" cy="17" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="7" r="1.8"/><circle cx="19" cy="17" r="1.8"/><path d="M6.6 7.9 10.4 11M6.6 16.1l3.8-3.1M13.6 11l3.8-3.1M13.6 13l3.8 3.1"/>',
  timeseries: '<path d="M4 4v16h16"/><path d="m7 15 3.5-4.5 3 3L19 7"/><circle cx="19" cy="7" r="1.2"/>',
  running: '<path d="M3 17.5V14l5-1.2 1.6-4.3 3 1.1-.9 2.3 4 1.5c2.7 1 5.3 2 5.3 4.1v1z"/><path d="m10.6 12.1 1.4.5M10 14l1.4.5M3 17.5h18"/>',
  belt: '<path d="M3 9.5h18v3.5H3z"/><path d="M10.5 8.5h3v5.5h-3z"/><path d="m11 14-2 6M13 14l2 6"/>',
  cooking: '<circle cx="10" cy="14" r="6"/><path d="M16 14h5.5"/><path d="M8 3.5c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5M12 3.5c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5"/>'
};
const topicIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${topicIcons[name] || ""}</g></svg>`;

const icons = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></g></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>`,
  back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m6 6-6-6 6-6"/></svg>`,
  external: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></g></svg>`,
  lock: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g></svg>`,
  copy: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></g></svg>`,
  sun: `<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>`,
  moon: `<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>`
};

function formatDate(ymd) {
  const [year, month] = ymd.split("-");
  const months = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
  return months[parseInt(month, 10) - 1] + " " + year;
}

const tag = text => `<span class="tag">${text}</span>`;
const delay = i => ` style="--d:${Math.min(i, 6) * 70}ms"`;
const sortedProjects = () => [...projects].sort((a, b) => b.date.localeCompare(a.date));

function socialLinks() {
  return `<a class="icon-btn" href="${profile.github}" target="_blank" rel="noopener" aria-label="GitHub">${icons.github}</a>`
    + `<a class="icon-btn" href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin}</a>`
    + `<a class="icon-btn" href="mailto:${profile.email}" aria-label="Email">${icons.mail}</a>`;
}

function cvButton(extraClass = "") {
  return `<a class="btn ${extraClass}" href="${profile.cv}" download>${icons.download} Download CV</a>`;
}

function sectionHead(title) {
  return `<div class="section-head reveal"><h2>${title}</h2></div>`;
}

function pageHead(title, intro = "", action = "") {
  return `<div class="page-head">
    <a class="back-link reveal" href="#home">${icons.back} Home</a>
    <div class="page-title-row reveal"${delay(1)}><h1>${title}</h1>${action}</div>
    ${intro ? `<p class="section-intro reveal"${delay(2)}>${intro}</p>` : ""}
  </div>`;
}

/* Gaussian-process regression, computed for real: RBF kernel, posterior mean,
   95% band and a few posterior samples. */
function choleskyDecompose(A) {
  const n = A.length;
  const L = A.map(() => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      let sum = A[i][j];
      for (let k = 0; k < j; k++) sum -= L[i][k] * L[j][k];
      L[i][j] = i === j ? Math.sqrt(Math.max(sum, 1e-12)) : sum / L[j][j];
    }
  }
  return L;
}

function forwardSolve(L, b) {
  const x = [];
  for (let i = 0; i < b.length; i++) {
    let sum = b[i];
    for (let k = 0; k < i; k++) sum -= L[i][k] * x[k];
    x.push(sum / L[i][i]);
  }
  return x;
}

function backSolve(L, b) {
  const n = b.length, x = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let k = i + 1; k < n; k++) sum -= L[k][i] * x[k];
    x[i] = sum / L[i][i];
  }
  return x;
}

function seededNormal(seed) {
  let a = seed >>> 0;
  const uniform = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return () => Math.sqrt(-2 * Math.log(uniform() + 1e-12)) * Math.cos(2 * Math.PI * uniform());
}

function gaussianProcess() {
  const kernel = (a, b) => Math.exp(-((a - b) ** 2) / (2 * 0.12 ** 2));
  const trainX = [0.06, 0.18, 0.3, 0.45, 0.72, 0.86, 0.95];
  const trainY = trainX.map(x => Math.sin(6.5 * x + 0.4) * 1.5);
  const grid = Array.from({ length: 81 }, (_, i) => i / 80);

  const L = choleskyDecompose(trainX.map((a, i) => trainX.map((b, j) => kernel(a, b) + (i === j ? 1e-4 : 0))));
  const alpha = backSolve(L, forwardSolve(L, trainY));
  const V = grid.map(x => forwardSolve(L, trainX.map(t => kernel(x, t))));
  const mean = grid.map(x => trainX.reduce((sum, t, i) => sum + kernel(x, t) * alpha[i], 0));
  const cov = grid.map((a, i) => grid.map((b, j) => kernel(a, b) - V[i].reduce((sum, v, k) => sum + v * V[j][k], 0) + (i === j ? 1e-6 : 0)));
  const std = cov.map((row, i) => Math.sqrt(Math.max(row[i], 0)));
  const Lpost = choleskyDecompose(cov);
  const normal = seededNormal(7);
  const samples = [0, 1, 2].map(() => {
    const z = grid.map(() => normal());
    return mean.map((m, i) => m + Lpost[i].reduce((sum, l, k) => sum + l * z[k], 0));
  });
  return { trainX, trainY, grid, mean, std, samples };
}

function heroSvg() {
  const gp = gaussianProcess();
  const [left, right, top, bottom] = [22, 306, 12, 180];
  const lows = gp.mean.map((m, i) => m - 1.96 * gp.std[i]);
  const highs = gp.mean.map((m, i) => m + 1.96 * gp.std[i]);
  const yMin = Math.min(...lows, ...gp.samples.flat()), yMax = Math.max(...highs, ...gp.samples.flat());
  const px = x => (left + x * (right - left)).toFixed(1);
  const py = y => (bottom - (y - yMin) / (yMax - yMin) * (bottom - top)).toFixed(1);
  const line = ys => gp.grid.map((x, i) => `${i ? "L" : "M"}${px(x)},${py(ys[i])}`).join(" ");
  const band = line(highs) + " " + gp.grid.map((x, i) => `L${px(x)},${py(lows[i])}`).reverse().join(" ") + " Z";

  return `<svg viewBox="0 0 320 200" role="img" aria-label="Gaussian process regression: posterior mean, 95% confidence band and three posterior samples fitted to six observations">
    <defs><linearGradient id="lineGrad" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient>
    <linearGradient id="bandGrad" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".16"/><stop offset="1" stop-color="var(--accent-2)" stop-opacity=".16"/></linearGradient></defs>
    <g stroke="var(--rule)" stroke-width="1"><line x1="${left - 4}" y1="${top - 4}" x2="${left - 4}" y2="${bottom + 6}"/><line x1="${left - 4}" y1="${bottom + 6}" x2="${right + 4}" y2="${bottom + 6}"/></g>
    <path class="fit-band" d="${band}" fill="url(#bandGrad)"/>
    <g fill="none" stroke-width="1.2" stroke-linecap="round">${gp.samples.map((ys, i) => `<path class="gp-sample" d="${line(ys)}" pathLength="1" stroke="${i % 2 ? "var(--accent-2)" : "var(--accent)"}" style="--i:${i}"/>`).join("")}</g>
    <path class="fit-line" d="${line(gp.mean)}" fill="none" stroke="url(#lineGrad)" stroke-width="2.5" stroke-linecap="round" pathLength="1"/>
    <g class="gp-obs">${gp.trainX.map((x, i) => `<circle cx="${px(x)}" cy="${py(gp.trainY[i])}" r="3.6" style="--i:${i}"/>`).join("")}</g>
  </svg>`;
}

/* ---------- Shell ---------- */

function renderNav() {
  const initials = profile.name.split(" ").map(part => part[0]).join("");
  const links = navItems.map(item => `<a href="#${item.id}" data-nav="${item.id}">${item.label}</a>`).join("");
  return `<header class="nav" id="nav"><div class="nav-inner">
    <a class="logo" href="#home" aria-label="Home"><span class="logo-mark">${initials}${profile.photo ? `<img src="${profile.photo}" alt="" onerror="this.remove()">` : ""}</span></a>
    <nav class="nav-links" aria-label="Main navigation">${links}</nav>
    <div class="nav-actions">
      <a class="icon-btn" href="${profile.cv}" download aria-label="Download CV" title="Download CV">${icons.download}</a>
      <button class="icon-btn" id="themeToggle" type="button" aria-label="Toggle dark mode">${icons.sun}${icons.moon}</button>
      <button class="icon-btn menu-btn" id="menuToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">${icons.menu}</button>
    </div>
  </div><nav class="mobile-menu" id="mobileMenu" aria-label="Mobile navigation">${links}</nav></header>`;
}

function renderFooter() {
  return `<footer class="site-footer"><span>© ${new Date().getFullYear()} ${profile.name}</span><span class="muted footer-note">This site was built with AI assistance.</span><button class="footer-top" type="button" data-top>Back to top ↑</button></footer>`;
}

/* ---------- Home page ---------- */

function renderHero() {
  const [first, ...rest] = profile.name.split(" ");
  return `<section class="hero" id="home">
    <div class="hero-text">
      <p class="eyebrow reveal"><span class="pulse" aria-hidden="true"></span>${profile.availability}</p>
      <p class="hello reveal"${delay(1)}>Hello! <span class="wave" aria-hidden="true">👋</span> I'm</p>
      <h1 class="reveal"${delay(2)}>${first} <em>${rest.join(" ")}</em></h1>
      <p class="headline reveal"${delay(3)}>${profile.headline}</p>
      <div class="cta-row reveal"${delay(4)}>
        <a class="btn primary" href="#projects">See my projects ${icons.arrow}</a>
        ${cvButton()}
        <span class="cta-divider" aria-hidden="true"></span>
        <div class="socials">${socialLinks()}</div>
      </div>
    </div>
    <div class="hero-visual reveal"${delay(3)}>
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-card">
        <div class="hero-card-bar"><span></span><span></span><span></span><code>gaussian_process.py</code></div>
        ${heroSvg()}
        <div class="hero-card-caption"><span class="gp-legend"><i class="lg-mean"></i>mean</span><span class="gp-legend"><i class="lg-band"></i>95% CI</span><span class="gp-legend"><i class="lg-sample"></i>samples</span><code>f | D ~ GP(μ, Σ)</code></div>
      </div>
    </div>
  </section>`;
}

function renderAbout() {
  const tile = item => `<li class="topic"><span class="topic-icon" aria-hidden="true">${topicIcon(item.icon)}</span><span>${item.label}</span></li>`;
  return `<section id="about">${sectionHead("About me")}
    <div class="about-card reveal">
      <p class="about-hook">${profile.bio} <span class="about-emoji" aria-hidden="true">🫡</span></p>
      <div class="about-cols">
        <div><h3 class="about-label">Topics I love</h3><ul class="topic-grid">${topics.map(tile).join("")}</ul></div>
        <div><h3 class="about-label">Hobbies</h3><ul class="passion-list">${interests.map(tile).join("")}</ul></div>
      </div>
    </div>
  </section>`;
}

function renderContact() {
  return `<section id="contact"><div class="contact-card reveal">
    <span class="section-index">Contact</span>
    <h2>Let's work <em>together</em></h2>
    <div class="contact-actions">
      <button class="btn big copy-btn" type="button" data-copy="${profile.email}">${icons.copy}<span>${profile.email}</span></button>
      ${cvButton("big")}
    </div>
    <div class="socials center">${socialLinks()}</div>
  </div></section>`;
}

/* ---------- Projects page ---------- */

function filterChips() {
  // Filter order; any tag not listed here is added at the end.
  const tagOrder = ["Learning", "Modeling", "Theory", "Deep Learning", "Machine Learning", "Health", "Industry"];
  const used = new Set(projects.flatMap(project => project.tags));
  const allTags = ["All", ...tagOrder.filter(t => used.has(t)), ...[...used].filter(t => !tagOrder.includes(t))];
  return allTags.map(t => `<button class="chip${t === activeTag ? " active" : ""}" data-tag="${t}" type="button" aria-pressed="${t === activeTag}">${t}</button>`).join("");
}

function projectCard(project, number, i) {
  const projectIndex = projects.indexOf(project);
  const firstReport = Array.isArray(project.reportUrl) ? project.reportUrl[0] : project.reportUrl;
  const github = project.github
    ? `<a class="icon-btn small" href="${project.github}" target="_blank" rel="noopener" aria-label="${project.title} on GitHub">${icons.github}</a>`
    : firstReport
      ? `<a class="pdf-link" href="${firstReport}" target="_blank" rel="noopener" aria-label="${project.title}: PDF report">${icons.doc}PDF</a>`
      : project.githubInProgress
        ? `<span class="private-note">${icons.doc}In progress</span>`
        : (project.githubConfidential ? `<span class="private-note">${icons.lock}Confidential</span>` : "");
  return `<article class="card reveal"${delay(i)}${project.id ? ` id="project-${project.id}"` : ""}>
    <div class="card-top"><span class="card-num">${String(number).padStart(2, "0")}</span><span>${project.dateLabel || formatDate(project.date)}</span></div>
    ${project.award ? `<span class="award">${project.award}</span>` : ""}
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="tags">${project.tags.map(tag).join("")}</div>
    <div class="card-foot"><button class="card-more" type="button" data-project="${projectIndex}">Read more ${icons.arrow}</button><div class="card-links">${github}</div></div>
  </article>`;
}

function projectCards() {
  const sorted = sortedProjects();
  const filtered = activeTag === "All" ? sorted : sorted.filter(project => project.tags.includes(activeTag));
  if (!filtered.length) return `<p class="empty-note">No project matches this tag yet.</p>`;
  return filtered.map((project, i) => projectCard(project, sorted.indexOf(project) + 1, i)).join("");
}

function renderProjectsPage() {
  return `<section class="page" id="projects">
    ${pageHead("Projects")}
    <div class="filter-row reveal"${delay(3)} id="filterRow" role="group" aria-label="Filter projects by tag">${filterChips()}</div>
    <div class="project-grid" id="projectGrid">${projectCards()}</div>
  </section>`;
}

/* ---------- Resume page (experience + education) ---------- */

function courseworkHtml(coursework) {
  if (Array.isArray(coursework)) return `<div class="tags coursework-flat">${coursework.map(tag).join("")}</div>`;
  return `<div class="coursework-menu">${Object.entries(coursework).map(([category, courses]) => `<details class="coursework-group"><summary>${category}<span class="count">${courses.length}</span></summary><div class="tags">${courses.map(tag).join("")}</div></details>`).join("")}</div>`;
}

function renderResumePage() {
  return `<div class="page" id="resume">
    ${pageHead("Resume", "", cvButton("primary"))}
    <section id="experience">${sectionHead("Experience")}
      <div class="timeline">${experience.map((entry, i) => `<article class="t-item reveal"${delay(i)}>
        <div class="t-head"><div><h3>${entry.title}</h3><div class="t-place">${entry.place}</div></div><span class="t-period">${entry.period}</span></div>
        ${entry.highlights ? `<ul class="t-list">${entry.highlights.map(h => `<li>${h}</li>`).join("")}</ul>` : `<p>${entry.description}</p>`}
        <div class="t-foot"><div class="tags">${entry.skills.map(tag).join("")}</div>${entry.projectLink ? `<a class="text-link" href="${entry.projectLink}">Related project ${icons.arrow}</a>` : ""}</div>
      </article>`).join("")}</div>
    </section>
    <section id="education">${sectionHead("Education")}
      <div class="timeline">${education.map((entry, i) => `<article class="t-item reveal"${delay(i)}>
        <div class="t-head"><div><h3>${entry.place}</h3><div class="t-place">${entry.title}</div></div><span class="t-period">${entry.period}</span></div>
        <ul class="t-list">${entry.details.map(d => `<li>${d}</li>`).join("")}</ul>
        ${entry.coursework ? `<details class="coursework"><summary>Coursework</summary>${courseworkHtml(entry.coursework)}</details>` : ""}
      </article>`).join("")}</div>
    </section>
  </div>`;
}

const pages = {
  home: () => renderHero() + renderAbout() + renderContact(),
  projects: renderProjectsPage,
  resume: renderResumePage
};

/* ---------- Modal ---------- */

function projectModal() {
  return `<div class="modal" id="projectModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" hidden><div class="modal-backdrop" data-close-modal></div><section class="modal-panel"><button class="modal-close" type="button" aria-label="Close project details" data-close-modal>&times;</button><div class="card-top"><span class="card-num" id="modalDate"></span><span class="award" id="modalAward" hidden></span></div><h2 id="modalTitle"></h2><div class="tags" id="modalTags"></div><p class="modal-summary" id="modalSummary"></p><div class="modal-label">Quick explanation</div><p id="modalReport"></p><div class="modal-links" id="modalLinks"></div></section></div>`;
}

function openProjectModal(projectIndex) {
  const project = projects[projectIndex];
  const modal = document.getElementById("projectModal");
  lastFocused = document.activeElement;
  document.getElementById("modalDate").textContent = project.dateLabel || formatDate(project.date);
  document.getElementById("modalTitle").textContent = project.title;
  const award = document.getElementById("modalAward");
  award.hidden = !project.award;
  award.textContent = project.award ? `${project.award}` : "";
  document.getElementById("modalTags").innerHTML = project.tags.map(tag).join("");
  document.getElementById("modalSummary").textContent = project.description;
  document.getElementById("modalReport").textContent = project.report;

  const reportUrls = Array.isArray(project.reportUrl) ? project.reportUrl : (project.reportUrl ? [project.reportUrl] : []);
  const reportLinks = reportUrls.length
    ? reportUrls.map((url, index) => `<a class="btn" href="${url}" target="_blank" rel="noopener">${icons.doc}${reportUrls.length > 1 ? `PDF report ${index + 1}` : "PDF report"}</a>`).join("")
    : project.reportInProgress ? `<span class="private-note">${icons.doc}Report in progress</span>`
    : (project.reportConfidential ? `<span class="private-note">${icons.lock}Report confidential</span>` : "");
  const githubLink = project.github
    ? `<a class="btn primary" href="${project.github}" target="_blank" rel="noopener">${icons.github}GitHub ${icons.external}</a>`
    : project.githubInProgress ? `<span class="private-note">${icons.github}Code in progress</span>`
    : (project.githubConfidential ? `<span class="private-note">${icons.lock}GitHub confidential</span>` : "");
  document.getElementById("modalLinks").innerHTML = githubLink + reportLinks;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

/* ---------- Behaviour ---------- */

function currentTheme() {
  return document.documentElement.dataset.theme
    || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
}

function setMenu(open) {
  const menu = document.getElementById("mobileMenu");
  const toggle = document.getElementById("menuToggle");
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

const revealer = "IntersectionObserver" in window && !reducedMotion
  ? new IntersectionObserver((entries, observer) => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in");
      observer.unobserve(el);
      // Once revealed, drop the stagger delay so hover effects react instantly.
      el.addEventListener("transitionend", () => el.style.setProperty("--d", "0ms"), { once: true });
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 })
  : null;

function observeReveals() {
  document.querySelectorAll(".reveal:not(.in)").forEach(el => revealer ? revealer.observe(el) : el.classList.add("in"));
}

function updateProjects() {
  document.getElementById("filterRow").innerHTML = filterChips();
  document.getElementById("projectGrid").innerHTML = projectCards();
  observeReveals();
}

function setActiveNav(id) {
  document.querySelectorAll("[data-nav]").forEach(link => link.toggleAttribute("aria-current", link.dataset.nav === id));
}

// Highlight the nav link of the home section currently in view.
function watchHomeSections() {
  if (spy) spy.disconnect();
  spy = null;
  if (currentPage !== "home" || !("IntersectionObserver" in window)) return;
  spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) setActiveNav(entry.target.id === "home" ? null : entry.target.id);
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["home", ...homeSections].forEach(id => spy.observe(document.getElementById(id)));
}

// Reads the URL hash and returns { page, target } (target = element id to scroll to, if any).
function parseHash() {
  let id = location.hash.slice(1);
  id = hashAliases[id] || id;
  if (!id || id === "home") return { page: "home", target: null };
  if (id.startsWith("project-")) return { page: "projects", target: id };
  if (pages[id]) return { page: id, target: null };
  if (pageAnchors[id]) return { page: pageAnchors[id], target: id };
  return { page: "home", target: homeSections.includes(id) ? id : null };
}

function route(initial = false) {
  const { page, target } = parseHash();
  const behavior = reducedMotion || initial ? "instant" : "smooth";

  if (page !== currentPage) {
    currentPage = page;
    document.getElementById("content").innerHTML = pages[page]();
    observeReveals();
    watchHomeSections();
    if (page !== "home") setActiveNav(page);
    else setActiveNav(null);
    window.scrollTo({ top: 0, behavior: "instant" });
    setMenu(false);
  } else if (!target) {
    window.scrollTo({ top: 0, behavior });
  }

  if (!target) return;
  let el = document.getElementById(target);
  if (!el && target.startsWith("project-") && activeTag !== "All") {
    activeTag = "All";
    updateProjects();
    el = document.getElementById(target);
  }
  if (!el) return;
  requestAnimationFrame(() => {
    if (target.startsWith("project-")) {
      el.classList.add("in");
      el.scrollIntoView({ behavior, block: "center" });
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    } else {
      el.scrollIntoView({ behavior });
    }
    // Web fonts can shift the layout after a direct link: re-align once they are loaded.
    if (initial && document.fonts) document.fonts.ready.then(() => el.scrollIntoView({ behavior: "instant", block: target.startsWith("project-") ? "center" : "start" }));
  });
}

function goHome(sectionId) {
  const behavior = reducedMotion ? "instant" : "smooth";
  if (location.hash) history.pushState(null, "", location.pathname + location.search);
  if (currentPage !== "home") route();
  if (!sectionId) { window.scrollTo({ top: 0, behavior }); return; }
  const el = document.getElementById(sectionId);
  if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior }));
}

function attachEvents() {
  document.addEventListener("click", event => {
    const chip = event.target.closest(".chip");
    if (chip) { activeTag = chip.dataset.tag; updateProjects(); return; }
    const more = event.target.closest("[data-project]");
    if (more) { openProjectModal(Number(more.dataset.project)); return; }
    if (event.target.closest("[data-close-modal]")) { closeProjectModal(); return; }
    if (event.target.closest("#themeToggle")) { toggleTheme(); return; }
    if (event.target.closest("#menuToggle")) { setMenu(!document.getElementById("mobileMenu").classList.contains("open")); return; }
    if (event.target.closest("[data-top]")) { window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" }); return; }

    const link = event.target.closest('a[href^="#"]');
    if (link) {
      setMenu(false);
      const id = link.getAttribute("href").slice(1);
      // Home sections (About, Contact) and the logo: scroll without putting a hash in the URL,
      // so a reload always lands on the top of the page.
      if (id === "home" || id === "top" || homeSections.includes(id)) {
        event.preventDefault();
        goHome(id === "home" || id === "top" ? null : id);
        return;
      }
      // Clicking a link to the hash we're already on doesn't fire hashchange: handle it here.
      if (link.getAttribute("href") === location.hash) { event.preventDefault(); route(); }
    }

    const copy = event.target.closest("[data-copy]");
    if (copy && navigator.clipboard) {
      navigator.clipboard.writeText(copy.dataset.copy).then(() => {
        const label = copy.querySelector("span");
        label.textContent = "Copied!";
        copy.classList.add("copied");
        setTimeout(() => { label.textContent = copy.dataset.copy; copy.classList.remove("copied"); }, 1600);
      });
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeProjectModal(); setMenu(false); }
  });

  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.addEventListener("hashchange", () => route());
  window.addEventListener("popstate", () => route());
}

function render() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.dataset.theme = saved;
  } catch (e) { /* storage unavailable */ }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  document.getElementById("app").innerHTML = renderNav() + `<main id="content"></main>` + renderFooter() + projectModal();
  attachEvents();
  const startHash = location.hash.slice(1);
  if (homeSections.includes(startHash) || startHash === "home" || startHash === "top") history.replaceState(null, "", location.pathname + location.search);
  route(true);
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
}

render();
