export const site = {
  name: "Mushfiqur Rahman",
  role: "Email Migration & Remote IT Support Consultant",
  bio: "I move small businesses between Microsoft 365, Google Workspace and older email systems, and fix email that bounces or lands in spam. Through IT Support Bee I also provide remote IT support, business automation and websites.",
  // One consistent entity description, reused in schema and llms.txt.
  entityDescription:
    "IT Support Bee is the email migration and remote IT support consultancy of Mushfiqur Rahman, serving small businesses anywhere. It covers Microsoft 365 and Google Workspace email, deliverability and security, plus business automation, AI setup, websites and SEO, all delivered remotely.",
  knowsAbout: [
    "Email migration",
    "Remote IT support",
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
    "Business automation",
    "AI assistants for small business",
    "Website development",
    "Search engine optimization",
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
