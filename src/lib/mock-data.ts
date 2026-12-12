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

const draftConstraints = [
  "Show a working prototype or clickable workflow and explain the main design choices.",
  "State how success will be measured and include a small, repeatable test plan.",
  "Account for accessibility, privacy and safe failure when data or connectivity is missing.",
];

type DraftInput = Omit<ProblemStatement, "categorySlotLimit" | "readyToPublish" | "draft" | "constraints">;

function draftProblem(problem: DraftInput): ProblemStatement {
  return {
    ...problem,
    categorySlotLimit: problem.category === "hardware" ? 3 : 7,
    readyToPublish: true,
    draft: true,
    constraints: draftConstraints,
  };
}

// Fresh draft prompts for the actual round. Edit these hardcoded entries with
// organiser-approved wording before publishing; the previous PPT evaluation
// prompts are intentionally not reused.
export const problemStatements: ProblemStatement[] = [
  draftProblem({
    id: "hospital-operations-hardware", domainId: "hospital-operations", category: "hardware",
    title: "Connected equipment return and readiness tag",
    summary: "Prototype a reusable tag that helps staff find shared equipment and know whether it is ready to use.",
    background: "Busy wards often lose time searching for portable devices such as monitors, infusion pumps and mobility aids. Paper sign-out sheets fall behind, while a location signal alone cannot tell staff whether an item has been cleaned, charged or marked for repair.",
    description: "Design a low-cost tag and nearby reader or gateway for shared hospital equipment. The system should support room-level finding, show a simple ready / cleaning / charging / service state, and keep working during network outages. Describe the sensing and identification approach, expected battery life, how staff update status, and how a misplaced or damaged tag is handled.",
    outcomes: ["A tag, reader and status workflow that can be demonstrated with a small equipment mock-up", "Estimated location accuracy, battery life and unit cost", "A dashboard or indicator that distinguishes location from readiness"],
    technologies: ["BLE, RFID or alternative identification", "Low-power embedded hardware", "Gateway connectivity", "Equipment workflow design"],
  }),
  draftProblem({
    id: "hospital-operations-software-1", domainId: "hospital-operations", category: "software",
    title: "Live shared-equipment dispatch board",
    summary: "Help ward teams request and return shared equipment without duplicate calls or stale availability lists.",
    background: "Equipment requests are commonly spread across phone calls, messaging groups and manual registers. A device may appear available while it is in use, awaiting cleaning or already reserved for another patient.",
    description: "Build a role-based dispatch board for shared hospital equipment. Staff should be able to request an item, see its current state and location, report a delay, and hand it over to another ward. Define how the system handles simultaneous requests, stale updates, urgent requests and items awaiting cleaning or repair. Use synthetic data and avoid patient identifiers.",
    outcomes: ["A request-to-return workflow with clear ownership and timestamps", "A priority and conflict-resolution rule that can be explained", "A small operations view showing wait time and unavailable equipment"],
    technologies: ["Web application", "Realtime event updates", "Role-based access", "Queue and status modelling"],
  }),
  draftProblem({
    id: "hospital-operations-software-2", domainId: "hospital-operations", category: "software",
    title: "Safer shift handover and workload snapshot",
    summary: "Turn routine task updates into a concise, actionable handover between hospital shifts.",
    background: "At shift change, pending tasks can be buried in notes or informal messages. Staff need a quick view of what is complete, what is waiting, and what needs escalation without creating another long report.",
    description: "Create a handover tool that groups work by status and urgency, records the person or role responsible, and highlights tasks nearing a locally configured due time. Demonstrate how an outgoing team hands over incomplete work and how the incoming team acknowledges it. Keep the prototype focused on operational tasks and use fictional records.",
    outcomes: ["A concise shift summary grouped by pending, handed over and escalated work", "Acknowledgement and audit trail for task ownership changes", "A usability test showing that a new user can identify urgent work quickly"],
    technologies: ["Workflow application", "Notifications", "Audit history", "Human-centred interface design"],
  }),
  draftProblem({
    id: "patient-care-hardware", domainId: "patient-care", category: "hardware",
    title: "Bedside repositioning and pressure-risk reminder",
    summary: "Prototype a non-diagnostic bedside aid that helps care teams remember and record patient repositioning.",
    background: "Patients with limited mobility may need regular repositioning, but busy care teams can lose track of the last turn or the preferred position. A reminder must support staff judgement and avoid treating a sensor reading as a diagnosis.",
    description: "Design a bedside device or wearable tag that records a repositioning event and provides a discreet reminder when a locally configured interval is reached. Explain how staff confirm a turn, how the device avoids false confidence from movement alone, how it is cleaned, and how alerts behave if it is removed or loses power. The prototype should not make clinical risk predictions.",
    outcomes: ["A sensor and staff-confirmation interaction that can be prototyped", "A configurable reminder flow with acknowledgement and missed-event handling", "A cleaning, attachment and battery plan for repeated ward use"],
    technologies: ["Pressure or motion sensing", "Embedded alert device", "Low-power design", "Human factors"],
  }),
  draftProblem({
    id: "patient-care-software-1", domainId: "patient-care", category: "software",
    title: "Accessible home-rehabilitation check-in",
    summary: "Make it easier for patients and therapists to follow a home exercise plan and share progress.",
    background: "People completing rehabilitation at home may forget exercise instructions or struggle to explain what they managed between appointments. A useful tool needs to adapt to different abilities and should not imply that self-reported progress replaces clinical review.",
    description: "Build an accessible check-in experience where a therapist can share a simple exercise plan and a patient can record completion, difficulty or a request for help. Support large text, low-bandwidth use and a caregiver-assisted mode. Show how a therapist reviews changes over time and how the system responds when a patient reports pain or cannot continue, without offering automated treatment advice.",
    outcomes: ["A patient and therapist workflow with an accessible prototype", "A progress view that separates self-report from clinical assessment", "A safe escalation path for help requests and interrupted exercises"],
    technologies: ["Accessible web or mobile interface", "Offline-first data capture", "Secure role-based sharing", "Progress visualisation"],
  }),
  draftProblem({
    id: "patient-care-software-2", domainId: "patient-care", category: "software",
    title: "Patient-friendly care instruction translator",
    summary: "Present a care team's approved instructions in a format and language a patient can understand.",
    background: "Patients may receive important instructions in unfamiliar language, dense text or a format that does not suit their reading or sensory needs. Informal translation can change meaning, especially for dates, doses and warning signs.",
    description: "Create a tool for care staff to enter or select approved instructions and produce a patient-facing version with plain-language wording, preferred language and accessible presentation. Keep the source instruction visible, require staff review before sharing, and preserve numbers, timing and warnings exactly. Demonstrate how a patient can request clarification or indicate that the instruction was not understood.",
    outcomes: ["A staff review and patient delivery workflow", "A check that protects numbers, dates and warning text from accidental changes", "Accessible presentation options and a clear clarification path"],
    technologies: ["Plain-language transformation", "Multilingual interface", "Accessibility tools", "Human review workflow"],
  }),
  draftProblem({
    id: "diagnostics-monitoring-hardware", domainId: "diagnostics-monitoring", category: "hardware",
    title: "Portable cold-chain exposure indicator",
    summary: "Build a reusable logger that shows when a medical supply has experienced a temperature excursion.",
    background: "Temperature-sensitive diagnostic and health supplies can be exposed to heat during transport or storage. A single current temperature reading may look normal after a damaging excursion has already passed.",
    description: "Design a portable logger that records temperature over time and gives a clear local indication when configurable limits or durations are exceeded. Describe sensor placement, sampling interval, calibration, memory during network loss, battery life and how a worker exports a trace. The device should record conditions for review rather than claim that a supply is clinically safe or unsafe by itself.",
    outcomes: ["A logger prototype or circuit and a readable excursion indicator", "A temperature error budget and sampling rationale", "A retained trace that can be inspected after connectivity returns"],
    technologies: ["Digital temperature sensor", "Microcontroller and non-volatile memory", "Battery management", "Calibration and data export"],
  }),
  draftProblem({
    id: "diagnostics-monitoring-software-1", domainId: "diagnostics-monitoring", category: "software",
    title: "Diagnostic sample quality and recollection tracker",
    summary: "Help a clinic spot incomplete or delayed diagnostic samples before results are held up.",
    background: "A sample may be delayed or rejected because its label, collection time, transport conditions or required fields are missing. Staff often discover the issue only after the sample reaches the laboratory.",
    description: "Build a tracking workflow from sample collection to laboratory receipt using synthetic records. Check required metadata, show chain-of-custody events, flag a delay against a configurable service window and make recollection or clarification actions visible. The system should distinguish a process warning from a test result and avoid exposing patient details in general status views.",
    outcomes: ["A collection-to-receipt state model with traceable events", "A configurable missing-data and delay rule", "A staff dashboard that limits identifiers to people who need them"],
    technologies: ["Workflow dashboard", "Barcode or QR integration concept", "Event history", "Privacy-aware access control"],
  }),
  draftProblem({
    id: "diagnostics-monitoring-software-2", domainId: "diagnostics-monitoring", category: "software",
    title: "Wearable trend review for clinician follow-up",
    summary: "Summarise patient-approved wearable data into clear trends for a clinician to review.",
    background: "Wearables can collect more readings than a care team can inspect one by one. A dashboard that hides gaps or turns a noisy reading into an alarm may be less useful than a transparent summary that supports a conversation.",
    description: "Create a review dashboard that imports a small synthetic time series, shows measurement coverage and missing data, and lets a clinician compare a selected period with a personal baseline. Any threshold should be configurable and presented as a review cue, not a diagnosis. Show how the patient consents to sharing, pauses sharing and sees which data has been reviewed.",
    outcomes: ["A trend view with data gaps and source clearly visible", "A transparent configurable review cue with no diagnostic claim", "A consent and clinician acknowledgement flow"],
    technologies: ["Time-series visualisation", "Wearable data import", "Consent controls", "Signal-quality indicators"],
  }),
  draftProblem({
    id: "public-health-hardware", domainId: "public-health", category: "hardware",
    title: "Low-cost handwashing station service monitor",
    summary: "Detect when a shared handwashing station needs attention without recording who used it.",
    background: "Public facilities can run out of water, soap or power before a routine inspection. Staff need to know which station needs service, while monitoring must avoid identifying or tracking people who use it.",
    description: "Prototype a battery-powered station monitor that reports a configurable low-supply or maintenance condition to a nearby indicator or gateway. Explain how each sensor detects the condition, how cleaning and splashes are handled, and how the device avoids capturing images, audio or personal identifiers. Include a manual inspection override and a simple fault indication.",
    outcomes: ["A sensor placement and alert prototype for one station mock-up", "A privacy-preserving fault and refill status", "A cleaning, battery and maintenance plan"],
    technologies: ["Level or flow sensing", "Low-power microcontroller", "Local indicator or wireless gateway", "Ingress-aware enclosure design"],
  }),
  draftProblem({
    id: "public-health-software-1", domainId: "public-health", category: "software",
    title: "Community clinic stock and referral coordination",
    summary: "Give nearby clinics a shared view of selected supply shortages and referral availability.",
    background: "Small clinics may discover a stockout or unavailable service only after a patient arrives. Phone-based coordination is hard to keep current across sites, especially when connectivity is unreliable.",
    description: "Build a lightweight coordination board where authorised clinics can update selected supply levels and referral availability. Show the last update time, support an offline queue and mark information as unverified when stale. Use aggregate stock and service data only; do not store identifiable patient information. Demonstrate how a receiving clinic acknowledges a referral request without promising availability automatically.",
    outcomes: ["A multi-clinic supply and service availability workflow", "A stale-data indicator and offline update path", "A privacy-conscious referral acknowledgement process"],
    technologies: ["Progressive web application", "Offline synchronisation", "Role-based clinic access", "Inventory status modelling"],
  }),
  draftProblem({
    id: "public-health-software-2", domainId: "public-health", category: "software",
    title: "Public-facility hygiene inspection planner",
    summary: "Help teams plan, record and follow up on hygiene inspections across shared facilities.",
    background: "Inspection records may be kept on paper and become difficult to compare across locations. A missed inspection or unresolved maintenance issue can remain hidden until the next visit.",
    description: "Create a planner for recurring facility checks with configurable checklists, evidence notes and follow-up tasks. Show overdue items by location, record who completed a check and preserve previous observations. The interface should work on a phone and tolerate poor connectivity. Use fictional locations and avoid collecting images or personal data unless a clear operational need is demonstrated.",
    outcomes: ["A reusable inspection template and task follow-up flow", "A location summary of completed, overdue and unresolved checks", "A small offline-capable mobile workflow"],
    technologies: ["Mobile-first application", "Offline forms", "Task reminders", "Location-based reporting"],
  }),
  draftProblem({
    id: "medication-safety-hardware", domainId: "medication-safety", category: "hardware",
    title: "Medication storage opening and temperature logger",
    summary: "Record access and storage conditions for a medication cabinet while keeping the device simple to audit.",
    background: "Some medicines require controlled storage, but paper logs can be incomplete and staff may not notice a door left open or a temperature excursion. A monitoring device should support routine checks without replacing authorised access procedures.",
    description: "Design a cabinet-mounted device that records door-open events and temperature over time, with a local alert for configurable out-of-range conditions. Do not build an access-control lock or record staff biometrics. Explain calibration, event timestamps, local storage during network outages, alert acknowledgement and how an authorised user reviews the log.",
    outcomes: ["A sensor and local alert prototype for a cabinet mock-up", "A clear audit log that survives network interruption", "A calibration and battery replacement plan"],
    technologies: ["Temperature sensing", "Magnetic door sensor", "Real-time clock and local storage", "Embedded alert design"],
  }),
  draftProblem({
    id: "medication-safety-software-1", domainId: "medication-safety", category: "software",
    title: "Patient medication routine and refill companion",
    summary: "Help a patient follow an existing medication schedule and prepare questions for a care professional.",
    background: "People may manage several medicines with different schedules, packaging and refill dates. Generic reminders can become noisy, and a missed reminder should not lead the software to change a prescribed dose.",
    description: "Create a patient-controlled schedule using sample instructions entered by an authorised care professional. Support reminders, taken / skipped / snoozed logging and a refill checklist. Make the original instruction easy to review, provide a way to flag confusion or side effects for follow-up, and never recommend a replacement dose or medication change.",
    outcomes: ["A clear daily schedule and patient-controlled reminder flow", "A history that distinguishes a reminder from a confirmed dose", "A safe question or follow-up request for the care team"],
    technologies: ["Mobile application", "Notification scheduling", "Accessible interaction", "Secure care-team sharing"],
  }),
  draftProblem({
    id: "medication-safety-software-2", domainId: "medication-safety", category: "software",
    title: "Medication handoff and reconciliation checklist",
    summary: "Make medication changes visible during a care transition so a professional can review discrepancies.",
    background: "When a patient moves between services, medication lists may come from different sources and have different update times. A list that merges them silently can hide a change or make an outdated instruction appear current.",
    description: "Build a professional-facing reconciliation workflow that places the patient-reported list, current care-team list and incoming instructions side by side. Highlight additions, removals, conflicting directions and unknown status without deciding which is correct. Require an authorised reviewer to record the decision and source, and provide a patient-friendly summary after review. Use fictional records.",
    outcomes: ["A side-by-side list comparison with provenance and last-updated time", "A reviewer decision and unresolved discrepancy workflow", "A patient-facing summary generated only after professional review"],
    technologies: ["Data comparison interface", "Audit trail", "Role-based review", "Medication list data modelling"],
  }),
];

export const getDomain = (id: string) => domains.find((domain) => domain.id === id);
export const getProblem = (id: string) => problemStatements.find((problem) => problem.id === id);
