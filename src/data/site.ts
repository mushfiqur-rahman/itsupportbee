export const site = {
  name: "Mushfiqur Rahman",
  role: "Remote IT Support & Automation Consultant",
  bio: "I help small businesses answer leads faster, cut admin and keep their IT running through IT Support Bee. My background is Microsoft 365 and Google Workspace: migrations, SPF, DKIM and DMARC, and remote admin support.",
  // One consistent entity description, reused in schema and llms.txt.
  entityDescription:
    "IT Support Bee is the remote IT support and automation consultancy of Mushfiqur Rahman, serving small businesses anywhere. It covers lead follow-up and AI automation, websites, SEO, security, and Microsoft 365 and Google Workspace email, all delivered remotely.",
  knowsAbout: [
    "Remote IT support",
    "Business automation",
    "AI assistants for small business",
    "Website development",
    "Search engine optimization",
    "Email migration",
    "Microsoft 365",
    "Google Workspace",
    "Exchange Online",
    "GoDaddy Microsoft 365 defederation",
    "Email deliverability",
    "SPF",
    "DKIM",
    "DMARC",
    "DNS",
    "Microsoft Entra ID",
    "Microsoft Intune",
  ],
  openToWork: true, // ক্লায়েন্টদের জন্য এভেইলেবল বোঝাতে
  email: "hello@itsupportbee.com",
  // International format; whatsappUrl below strips it to digits for wa.me.
  whatsapp: "+8801737760068",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Software Technology Park",
      addressLocality: "Jashore",
      addressCountry: "BD",
    },
  ],
  // Target markets, used for schema.org areaServed.
  areaServed: [
    // Fully remote: any business, any country. Location pages add their own
    // city-level areaServed on top of this.
    { "@type": "Place", name: "Worldwide" },
  ],
  website: "https://itsupportbee.com",
  // IT Support Bee's own profiles: footer icons and Organization schema sameAs.
  companySocials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/itsupportbee",
      icon: "simple-icons:linkedin",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/itsupportbee",
      icon: "simple-icons:facebook",
    },
    { name: "X", url: "https://x.com/itsupportbee", icon: "simple-icons:x" },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@itsupportbee",
      icon: "simple-icons:youtube",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/itsupportbee",
      icon: "simple-icons:instagram",
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@itsupportbee",
      icon: "simple-icons:tiktok",
    },
  ],
  // Founder's personal profiles: blog author box and Person schema sameAs.
  socials: [
    { label: "GitHub", url: "https://github.com/mushfiqur-rahman" },
    { label: "LinkedIn", url: "https://linkedin.com/in/itmushfiq" },
    { label: "X (Twitter)", url: "https://x.com/itsupportbee" },
    { label: "YouTube", url: "https://youtube.com/itmushfiq" },
    { label: "Agency", url: "https://itsupportbee.com" },
  ],
};

// Opens a WhatsApp chat with a short first message already typed.
export const whatsappUrl = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I found you on itsupportbee.com and I need help with ")}`;
