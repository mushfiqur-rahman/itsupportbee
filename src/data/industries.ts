// Industries shown in the "My Niche Specializations" section on the home page.
// icon: a Lucide icon name (https://lucide.dev/icons/), without the "lucide:" prefix.
export interface Industry {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export const industries: Industry[] = [
  {
    icon: "megaphone",
    title: "Marketing & Creative Agencies",
    description:
      "Keep client projects moving with organized workspaces, reliable email, and smooth onboarding for distributed teams.",
    tags: ["Client collaboration", "Email deliverability"],
  },
  {
    icon: "scale",
    title: "Law Firms",
    description:
      "Manage access to sensitive documents, simplify mailbox migrations, and keep communication organized across your practice.",
    tags: ["Access management", "Secure collaboration"],
  },
  {
    icon: "heart-pulse",
    title: "Healthcare Practices",
    description:
      "Support the people behind patient care with carefully managed accounts, secure workspace settings, and dependable everyday IT.",
    tags: ["Account security", "Staff IT support"],
  },
  {
    icon: "shopping-bag",
    title: "E-commerce Businesses",
    description:
      "Connect your business tools, troubleshoot email delivery, and automate repetitive tasks so your team can focus on customers.",
    tags: ["Workflow automation", "Business email"],
  },
  {
    icon: "blocks",
    title: "SaaS & Technology Companies",
    description:
      "Build a more manageable IT foundation with cloud administration, onboarding workflows, and support for a growing remote team.",
    tags: ["Cloud administration", "Team onboarding"],
  },
  {
    icon: "heart-pulse",
    title: "Dental Clinics",
    description:
      "Keep front-desk teams connected with reliable business email, managed staff accounts, and remote support for everyday IT issues.",
    tags: ["Front-desk IT", "Staff account management"],
  },
  {
    icon: "droplets",
    title: "Carpet Cleaning",
    description:
      "Keep customer inquiries organized and connect office and field teams with shared calendars, business email, and practical workflow automation.",
    tags: ["Customer inquiries", "Shared calendars"],
  },
  {
    icon: "sparkles",
    title: "Cleaning Companies",
    description:
      "Simplify communication across cleaning crews with organized shared files, staff onboarding, and connected business tools.",
    tags: ["Team communication", "Staff onboarding"],
  },
  {
    icon: "truck",
    title: "Moving Companies",
    description:
      "Help office and moving crews stay coordinated with shared schedules, accessible job documents, and dependable business email.",
    tags: ["Crew coordination", "Document access"],
  },
  {
    icon: "wrench",
    title: "Restoration",
    description:
      "Support time-sensitive projects with organized project files, secure team access, and reliable communication between office and field staff.",
    tags: ["Project collaboration", "Secure file sharing"],
  },
  {
    icon: "house",
    title: "Roofing",
    description:
      "Keep estimates, project documents, and team communication organized with managed cloud workspaces and support for office and field teams.",
    tags: ["Cloud workspaces", "Project documents"],
  },
  {
    icon: "bug",
    title: "Pest Control",
    description:
      "Connect technicians and office staff through shared schedules, reliable email, and automation for routine administrative tasks.",
    tags: ["Technician coordination", "Workflow automation"],
  },
  {
    icon: "activity",
    title: "Chiropractors",
    description:
      "Reduce everyday IT friction with managed staff accounts, secure collaboration tools, and remote troubleshooting for your practice.",
    tags: ["Practice IT support", "Access management"],
  },
  {
    icon: "flower-2",
    title: "Medspas",
    description:
      "Support your front desk and growing team with dependable email, organized cloud tools, and careful account onboarding and offboarding.",
    tags: ["Business email", "Team access"],
  },
];
