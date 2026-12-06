import type { Announcement, Domain, ProblemStatement } from "@/types";

export const domains: Domain[] = [
  {
    id: "hospital-operations",
    title: "Hospital Operations, Logistics & Ergonomics",
    shortTitle: "Hospital operations",
    description: "Rethink the connected systems, workflows and spaces that help care teams do their best work.",
    accent: "cyan",
    icon: "hospital",
  },
  {
    id: "patient-care",
    title: "Patient Care, Assistive Technology & Rehabilitation",
    shortTitle: "Patient care",
    description: "Design more supportive experiences for care, recovery, accessibility and independent living.",
    accent: "blue",
    icon: "patient",
  },
  {
    id: "diagnostics-monitoring",
    title: "Diagnostics, Monitoring & Wearable Health",
    shortTitle: "Diagnostics & monitoring",
    description: "Explore connected sensing and clearer insight across diagnostics, monitoring and wearables.",
    accent: "aqua",
    icon: "monitor",
  },
  {
    id: "public-health",
    title: "Healthcare Logistics, Hygiene & Public Health",
    shortTitle: "Public health",
    description: "Consider how technology can support safer environments and more resilient health logistics.",
    accent: "green",
    icon: "public",
  },
  {
    id: "medication-safety",
    title: "Medication Safety, Adherence & Error Prevention",
    shortTitle: "Medication safety",
    description: "Create thoughtful ways to make medication routines easier to follow and safer to manage.",
    accent: "violet",
    icon: "medication",
  },
];

export const announcements: Announcement[] = [];

export const problemStatements: ProblemStatement[] = [
  {
    id: "PS-01",
    title: "Hardware: Objective spasticity quantification device",
    domainId: "patient-care",
    summary: "Design a handheld or strap-on device that produces a repeatable spasticity score from passive stretching.",
    background: "Patients with stroke, cerebral palsy or spinal cord injury often develop spasticity, but therapists grade it by feel using the Modified Ashworth Scale. That scale is subjective, varies between therapists and cannot reliably track treatment progress.",
    description: "Design a device that measures joint resistance during passive stretching at different speeds, separates the velocity-dependent neural component from passive mechanical stiffness, and produces a repeatable spasticity score. Explain the sensing approach, the biomechanical model, how variation in stretching speed is handled, and the expected measurement error with a plan to validate it against clinical scales.",
    outcomes: [
      "Sensing approach for force or torque, joint angle and velocity",
      "Biomechanical model separating neural and mechanical resistance",
      "Quantified measurement error and a validation plan against clinical scales",
    ],
    constraints: [
      "Support every design choice with calculations or quantitative estimates",
      "Compare at least one alternative approach and explain why it was rejected",
      "Identify the most likely failure or edge case and how the solution handles it",
      "Define a measurable indicator showing whether the solution is effective",
    ],
    technologies: ["Force or torque sensing", "Joint angle and velocity measurement", "Biomechanical modelling", "Embedded signal processing"],
    illustrative: false,
  },
  {
    id: "PS-02",
    title: "Software: Real-time conversation access for deafblind patients",
    domainId: "patient-care",
    summary: "Deliver live multi-speaker hospital conversation to a deafblind patient through braille or vibrotactile output at a readable rate.",
    background: "Deafblind patients in hospital are often cut off from what doctors, nurses and family say, and tactile-sign interpreters are very rare. Touch reading is much slower than speech, so simply converting speech to text cannot keep up.",
    description: "Design a system that captures live multi-speaker conversation and delivers it through a refreshable braille display or a vibrotactile code. It should compress and prioritise content without losing critical meaning such as doses, consent questions and warnings, show who is speaking, and let the patient interrupt, ask for repetition and reply.",
    outcomes: [
      "Quantified gap between speech rate and tactile reading rate, and how it is closed",
      "Rules deciding what may and may not be compressed",
      "Handling of speaker changes and the patient's replies through touch",
      "A proof plan showing that no critical meaning is lost",
    ],
    constraints: [
      "Support every design choice with calculations or quantitative estimates",
      "Compare at least one alternative approach and explain why it was rejected",
      "Identify the most likely failure or edge case and how the solution handles it",
      "Define a measurable indicator showing whether the solution is effective",
    ],
    technologies: ["Live speech capture and speaker separation", "Braille or vibrotactile output", "Real-time summarisation and prioritisation", "Accessible two-way input"],
    illustrative: false,
  },
  {
    id: "PS-03",
    title: "Hardware: Low-cost newborn hearing screener using otoacoustic emissions",
    domainId: "diagnostics-monitoring",
    summary: "Build a low-cost screening probe and processing unit that gives a reliable pass or refer result for newborns.",
    background: "Newborn hearing loss often goes undetected because screening equipment is expensive. Children identified late miss the critical window for speech and language development. A healthy inner ear produces faint otoacoustic emissions, but detecting them needs low-noise acoustics and careful signal processing.",
    description: "Design a low-cost otoacoustic emission probe and processing unit that delivers the stimulus, extracts the faint response despite ambient noise, crying and probe movement, and gives a reliable pass or refer result. Explain the stimulus design (DPOAE or TEOAE), the noise budget, probe fit and artefact handling, the decision rule, and the cost breakdown.",
    outcomes: [
      "Stimulus design (DPOAE or TEOAE) with justification",
      "Noise budget showing the response is detectable with the chosen microphone and averaging",
      "Probe fit, artefact handling and a pass or refer decision rule",
      "Cost breakdown",
    ],
    constraints: [
      "Support every design choice with calculations or quantitative estimates",
      "Compare at least one alternative approach and explain why it was rejected",
      "Identify the most likely failure or edge case and how the solution handles it",
      "Define a measurable indicator showing whether the solution is effective",
    ],
    technologies: ["Acoustic stimulus and microphone", "Signal averaging and noise rejection", "Low-cost embedded processing", "Probe design"],
    illustrative: false,
  },
  {
    id: "PS-04",
    title: "Software: Diagnostic-grade digitisation of photographed paper ECGs",
    domainId: "diagnostics-monitoring",
    summary: "Convert a phone photo of a paper ECG into calibrated digital signals for each lead, with a confidence level per lead.",
    background: "In many primary health centres, ECGs are printed on thermal paper that fades within months. Staff photograph the printout, but photos are often tilted, curved, shadowed or cropped, so cardiologists receive degraded images and automated interpretation becomes impossible.",
    description: "Design a system that converts a phone photograph of a paper ECG into calibrated digital signals for each lead. It should correct perspective, curvature, lighting and grid interference, identify lead layout and calibration pulses, separate overlapping traces, and report a confidence level per lead so unreliable sections are flagged rather than silently reconstructed.",
    outcomes: [
      "Processing pipeline for perspective, curvature and lighting correction",
      "Time and amplitude calibration recovered from the grid and calibration pulse",
      "Per-lead confidence with flagging of unreliable sections",
      "Error metrics proving that ST elevation and QT interval are preserved",
    ],
    constraints: [
      "Support every design choice with calculations or quantitative estimates",
      "Compare at least one alternative approach and explain why it was rejected",
      "Identify the most likely failure or edge case and how the solution handles it",
      "Define a measurable indicator showing whether the solution is effective",
    ],
    technologies: ["Image rectification and computer vision", "Trace extraction and separation", "Calibration and error analysis", "Photo quality guidance"],
    illustrative: false,
  },
];

export const getDomain = (id: string) => domains.find((domain) => domain.id === id);
export const getProblem = (id: string) => problemStatements.find((problem) => problem.id === id);