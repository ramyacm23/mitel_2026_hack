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

export const announcements: Announcement[] = [
  {
    id: "sample-welcome",
    title: "A space for event updates",
    body: "Official event announcements will appear here when they are available. This card is sample content for the Phase 1 interface.",
    date: "Date to be announced",
    category: "Event update",
    pinned: true,
  },
  {
    id: "sample-platform",
    title: "Participant portal preview",
    body: "This portal currently uses mock content. Event information and participant features will be connected in a later phase.",
    date: "Date to be announced",
    category: "Platform",
  },
];

export const problemStatements: ProblemStatement[] = [
  {
    id: "ILL-01",
    title: "A clearer view of shared hospital resources",
    domainId: "hospital-operations",
    summary: "Illustrative concept: explore how a connected interface could help a care team understand shared resource availability.",
    background: "In a busy care environment, information about shared equipment can be spread across conversations, paper notes and separate systems. This fictional prompt invites teams to consider how that information might be brought together.",
    description: "Imagine a lightweight, privacy-aware way for a care team to see the reported status and location of shared resources. The prototype may focus on the way information is entered, updated and understood by different people.",
    outcomes: ["A clear status view for a selected resource type", "A simple way to report or update resource status", "A short explanation of user roles and privacy choices"],
    constraints: ["Use synthetic information only", "Do not connect to clinical systems", "Make the concept understandable without specialist hardware"],
    technologies: ["Web or mobile interface", "IoT concepts", "Data visualisation", "Accessibility-first design"],
    illustrative: true,
  },
  {
    id: "ILL-02",
    title: "Supporting a more consistent care routine",
    domainId: "patient-care",
    summary: "Illustrative concept: prototype an accessible, user-controlled tool that helps someone follow a care routine.",
    background: "People may need to manage recurring care tasks while balancing different schedules and preferences. This fictional prompt asks teams to examine how a considerate digital experience could support that process.",
    description: "Design a prototype that lets a person organise a set of recurring care activities and reflect on what helps them stay on track. Keep control with the user and consider how reminders, preferences and accessibility fit together.",
    outcomes: ["An adaptable routine overview", "A user-controlled reminder concept", "A demonstration of accessible interaction choices"],
    constraints: ["Do not provide medical advice", "Use fictional profiles and tasks", "Explain how a user can adjust or disable reminders"],
    technologies: ["Mobile or web interface", "Notification concepts", "Assistive technology", "Human-centred design"],
    illustrative: true,
  },
  {
    id: "ILL-03",
    title: "Making wearable signals easier to explore",
    domainId: "diagnostics-monitoring",
    summary: "Illustrative concept: turn sample sensor readings into a clear, contextual monitoring experience.",
    background: "Sensor readings can be difficult to interpret when they appear without context. This fictional prompt invites a team to explore how a person might review example signals over time.",
    description: "Build a visual prototype that presents a small set of synthetic wearable readings with clear labels and context. Consider how the interface communicates uncertainty and avoids suggesting a diagnosis.",
    outcomes: ["A readable trend view using synthetic data", "Helpful context for each displayed signal", "An explicit explanation of prototype limitations"],
    constraints: ["Use synthetic readings only", "Do not infer or present a diagnosis", "Show units and accessible labels"],
    technologies: ["Wearable sensors", "Signal processing", "Data visualisation", "Web or mobile interface"],
    illustrative: true,
  },
  {
    id: "ILL-04",
    title: "A connected view of hygiene practices",
    domainId: "public-health",
    summary: "Illustrative concept: explore how a simple system could help a facility review routine hygiene activity using synthetic data.",
    background: "Routine practices can involve many people and shared spaces. This fictional prompt asks how clear, non-punitive information might support awareness and follow-up.",
    description: "Prototype a simple way to represent synthetic reports of hygiene-related activities across a shared environment. Consider what context helps a facilities team notice patterns and plan follow-up.",
    outcomes: ["A simple view of synthetic activity reports", "A clear way to add context to a report", "An explanation of how the tool supports awareness"],
    constraints: ["Use synthetic, non-identifiable information", "Avoid individual performance scoring", "Do not make claims about infection or disease"],
    technologies: ["Web interface", "IoT concepts", "Data visualisation", "Privacy-aware design"],
    illustrative: true,
  },
  {
    id: "ILL-05",
    title: "A thoughtful medication routine companion",
    domainId: "medication-safety",
    summary: "Illustrative concept: consider an accessible, user-controlled way to organise a fictional medication schedule.",
    background: "Medication routines may involve repeated tasks and different preferences. This fictional prompt invites teams to consider how a digital companion could make a routine easier to review.",
    description: "Create a prototype for organising a fictional medication schedule. Focus on clear information, user control and an easy way to review what the user has recorded.",
    outcomes: ["A readable schedule overview for fictional data", "User-adjustable reminder preferences", "A clear record of what the user has marked"],
    constraints: ["Do not offer dosing guidance or medical advice", "Use fictional schedules and identities", "Make all reminder settings user controlled"],
    technologies: ["Mobile or web interface", "Notification concepts", "Accessibility", "Human-centred design"],
    illustrative: true,
  },
];

export const getDomain = (id: string) => domains.find((domain) => domain.id === id);
export const getProblem = (id: string) => problemStatements.find((problem) => problem.id === id);
