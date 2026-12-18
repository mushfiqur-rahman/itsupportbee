// Client reviews. "services" tags let service pages show matching proof.
export type ServiceKey =
  | "migration"
  | "deliverability"
  | "workspace"
  | "m365"
  | "marketing"
  | "automation"
  | "remote"
  | "web"
  | "app"
  | "brand"
  | "design"
  | "video"
  | "digital"
  | "social"
  | "ads";

// Add the client's real 11-character YouTube video ID to enable video playback.
// Optional thumbnail overrides the YouTube thumbnail or client photo.
export const testimonials: {
  services: ServiceKey[];
  feedback: string;
  rating: number;
  name: string;
  avatar: string;
  designation: string;
  work: string;
  youtubeId?: string;
  thumbnail?: string;
}[] = [
  {
    services: ["workspace"],
    feedback:
      "Great experience working together on our Google Workspace administration and setup. He was knowledgeable, responsive and patient in helping us organise our Workspace structure and work through the different administrative requirements. Communication was clear throughout, and he was able to explain the technical aspects in a way that was easy to understand. The work was completed smoothly and professionally, and I would be happy to engage him again for future Google Workspace administration and support.",
    rating: 5,
    name: "Ceci Cheng",
    avatar: "/clients/Ceci Cheng.png",
    designation: "Entrepreneur",
    work: "Restructure and set up my Google Workspace.",
  },
  {
    services: [],
    feedback:
      "Working with Mushfiqur was an absolute pleasure. He delivered high-quality work ahead of schedule, communicated clearly throughout the entire project, and was incredibly responsive to feedback. His professionalism and attention to detail truly stood out. I highly recommend Mushfiqur to anyone looking for reliable, top-notch freelance support. I’ll definitely be working with him again in the future!",
    rating: 5,
    name: "Joanne Fernandez",
    avatar: "/clients/Joanne Fernandez.png",
    designation: "Entrepreneur",
    work: "Google Drive and Workspace Assistance for E-commerce Store",
  },
  {
    services: ["automation"],
    feedback:
      "Thank you for your excellent work on the project! Your API Development & implementations were precise, well-documented, and easy to integrate. I really appreciate your problem-solving skills and proactive communication. While we needed more frontend design input, your work fully met the functional requirements and was delivered professionally. Looking forward to collaborating again!",
    rating: 5,
    name: "Ferdinand Netsch",
    avatar: "/clients/Ferdinand Netsch.png",
    designation: "CEO",
    work: "Django Front-End Developer",
  },
  {
    services: ["migration"],
    feedback:
      "If you need help with Microsoft or Google migrations, look no further! Mushfiqur is a wizard",
    rating: 5,
    name: "Eric Arbuzow",
    avatar: "/clients/Eric Arbuzow.png",
    designation: "CEO",
    work: "Google Migration from Microsoft 365",
  },
  {
    services: ["workspace", "m365", "remote"],
    feedback:
      "Very helpful workshop with Mushfiqur solved my complicated Microsoft / Google synching calendar nightmare. He has a quiet strength and is very smart when it comes to multi-step operations. I could not have solved this without him! Will return for any tech issue",
    rating: 5,
    name: "Lexie Kier",
    avatar: "/clients/Lexie Kier.png",
    designation: "CEO",
    work: "Outlook Calendar to Google Calendar Sync Specialist",
  },
  {
    services: ["migration", "m365"],
    feedback:
      "We hired Mushfiqur to manage our email migration from Google to Microsoft 365 and handle DNS record updates, and the entire process was seamless. He was an excellent communicator and always available to answer questions. His professionalism and polite manner made the experience stress-free. Everything was completed efficiently, on time and to a very high standard. We’re very happy with the outcome and would absolutely recommend him to anyone looking for reliable IT support and won't hesitate to hire him again in the future. Thank you Mushfiqur.",
    rating: 5,
    name: "Melissa Walsh",
    avatar: "/clients/Melissa Walsh.png",
    designation: "Founder",
    work: "Gmail Accounts Transfer to Microsoft 365 Account",
  },
  {
    services: ["migration"],
    feedback:
      "Amazing freelancer. Will hire next time we need help with a client's email.",
    rating: 5,
    name: "Eric Dingler",
    avatar: "/clients/Eric Dingler.png",
    designation: "Entrepreneur & coach",
    work: "Email Migration from SiteGround to Namecheap.",
  },
  {
    services: ["deliverability"],
    feedback:
      "Couldn't be happier with the service provided! Great communicator and got the job done promptly!",
    rating: 5,
    name: "Sam Muggleton",
    avatar: "/clients/avatar.png",
    designation: "CEO",
    work: "Fix Email Deliverability & DNS Records(SPF,DKIM,DMARC).",
  },
  {
    services: ["workspace", "deliverability"],
    feedback:
      "Mushfiqur is an outstanding IT support engineer and web developer. He helped me get my Google Workspace email fully operational, configured DNS records correctly, and ensured smooth email forwarding for multiple addresses. He is highly knowledgeable, responsive, and communicates clearly throughout the process. Even with complex setups involving GoDaddy, Squarespace, and Google Workspace, he was patient, thorough, and proactive in solving issues. I highly recommend him for anyone needing expert IT support or web development services.",
    rating: 5,
    name: "Tony DiSanza",
    avatar: "/clients/Tony DiSanza.png",
    designation: "Chief Revenue Officer",
    work: "Website and Email Configuration Specialist",
  },
  {
    services: ["deliverability", "marketing"],
    feedback:
      "Mushfiqur was fantastic to work with! He quickly diagnosed and fixed my email delivery issues, ensuring Google Workspace, HubSpot, and Squarespace were all properly configured. He communicated clearly, was patient with my questions, and followed up to make sure everything was working smoothly. Highly recommended for any IT or email setup needs!",
    rating: 5,
    name: "Sophia Lux",
    avatar: "/clients/Sophia Lux.png",
    designation: "CEO",
    work: "Email Issues that need to be resolved",
  },
  {
    services: ["migration", "workspace"],
    feedback:
      "Mushfiqur did a fantastic job performing our migration from DreamHost to Google Workspace. He stayed in constant communication and agreed to work during my company's off-hours. He was professional and delivered a complete project on time. I have nothing but good things to say about Mushfiqur's service, and I will use him again in the future should my company need someone with his skill set.",
    rating: 5,
    name: "Corey Mach",
    avatar: "/clients/Corey MacH.png",
    designation: "Director of Operations",
    work: "Migration Project Manager Google Workspace Experience Required",
  },
  {
    services: ["deliverability", "remote"],
    feedback:
      "Mushfiqur did an excellent job! He quickly helped us resolve our email delivery issue, and it's clear that he is highly experienced and knowledgeable. It was a pleasure working with him!",
    rating: 5,
    name: "Natalie Harari",
    avatar: "/clients/avatar.png",
    designation: "VP Strategic Alliances",
    work: "IT Support Engineer",
  },
  {
    services: ["remote"],
    feedback: "Mushfiqur was very helpful and completed the task set for him",
    rating: 5,
    name: "Rael Fassy",
    avatar: "/clients/avatar.png",
    designation: "CEO",
    work: "FIx email on my macbook",
  },
  {
    services: ["deliverability", "marketing"],
    feedback:
      "Fast and succeeded in completing my MX, SPF, DMARC and DKIM setup for instantly.ai campaign. I can recommend Mushfiq",
    rating: 5,
    name: "Carlo Rubinstein",
    avatar: "/clients/Carlo Rubinstein.png",
    designation: "Coach",
    work: "Email Campaign Authentication Setup: SPF, DMARC, and DKIM",
  },
  {
    services: ["deliverability", "workspace", "remote"],
    feedback:
      "Mushfiq was very responsive and professional, it was a pleasure working with him. He was able to troubleshoot and fix my problem in a very timely manner. I truly appreciate his help and I would both hire him again and recommend him to others.",
    rating: 5,
    name: "Jennifer Goodwin",
    avatar: "/clients/avatar.png",
    designation: "CEO",
    work: "Google Workspace Mail Delivery Troubleshooting Expert",
  },
];
