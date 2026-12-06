export type Domain = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: "cyan" | "blue" | "aqua" | "violet" | "green";
  icon: "hospital" | "patient" | "monitor" | "public" | "medication";
};

export type ProblemStatement = {
  id: string;
  title: string;
  domainId: string;
  summary: string;
  background: string;
  description: string;
  outcomes: string[];
  constraints: string[];
  technologies: string[];
  illustrative: boolean;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  date: string;
  category: "Event update" | "Participant note" | "Platform";
  pinned?: boolean;
};
