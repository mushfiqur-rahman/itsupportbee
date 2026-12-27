// Industries shown in the "in your line of work" section on the home page.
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
      "Client files sit in personal drives and campaign emails land in spam. I organise the files and fix the sending.",
    tags: ["Client collaboration", "Email deliverability"],
  },
  {
    icon: "scale",
    title: "Law Firms",
    description:
      "Too many people can open sensitive files, and old mail is hard to move. I limit access and plan the migration.",
    tags: ["Access management", "Secure collaboration"],
  },
  {
    icon: "heart-pulse",
    title: "Healthcare Practices",
    description:
      "Shared logins and old staff accounts put patient details at risk. I set up separate accounts, MFA and leaver checks.",
    tags: ["Account security", "Staff IT support"],
  },
  {
    icon: "shopping-bag",
    title: "E-commerce Businesses",
    description:
      "Order emails go missing and staff copy details between apps. I fix delivery and connect the tools.",
    tags: ["Workflow automation", "Business email"],
  },
  {
    icon: "blocks",
    title: "SaaS & Technology Companies",
    description:
      "The team grows faster than the IT setup. I put accounts, access and onboarding in order for remote staff.",
    tags: ["Cloud administration", "Team onboarding"],
  },
  {
    icon: "heart-pulse",
    title: "Dental Clinics",
    description:
      "The front desk stops when email or a login fails. I fix it remotely and keep staff accounts tidy.",
    tags: ["Front-desk IT", "Staff account management"],
  },
  {
    icon: "droplets",
    title: "Carpet Cleaning",
    description:
      "Enquiries arrive while you're on a job. I set up quick replies, a booking link and a calendar the crew can see.",
    tags: ["Customer inquiries", "Shared calendars"],
  },
  {
    icon: "sparkles",
    title: "Cleaning Companies",
    description:
      "Crews change often and messages get lost. I set up staff accounts, shared schedules and simple leaver steps.",
    tags: ["Team communication", "Staff onboarding"],
  },
  {
    icon: "truck",
    title: "Moving Companies",
    description:
      "The office and the crew see different schedules. I set up shared calendars and job documents that open on a phone.",
    tags: ["Crew coordination", "Document access"],
  },
  {
    icon: "wrench",
    title: "Restoration",
    description:
      "Urgent jobs need photos and paperwork fast. I organise shared job folders that office and field staff can reach.",
    tags: ["Project collaboration", "Secure file sharing"],
  },
  {
    icon: "house",
    title: "Roofing",
    description:
      "Estimates go out and nobody follows up. I set up reminders, and job folders your office and crew can share.",
    tags: ["Cloud workspaces", "Project documents"],
  },
  {
    icon: "bug",
    title: "Pest Control",
    description:
      "Repeat visits depend on someone's memory. I automate reminders and share the schedule with technicians.",
    tags: ["Technician coordination", "Workflow automation"],
  },
  {
    icon: "activity",
    title: "Chiropractors",
    description:
      "Small IT problems eat into appointments. I fix email, calendars and sign-ins remotely.",
    tags: ["Practice IT support", "Access management"],
  },
  {
    icon: "flower-2",
    title: "Medspas",
    description:
      "Enquiries wait while the front desk is busy. I set up quick replies, reminders and safe staff accounts.",
    tags: ["Business email", "Team access"],
  },
];
