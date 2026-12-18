// Team members shown on the About page (/about/#team).
//
// To add someone:
//   1. Put their photo in public/team/ (portrait, about 600x750, JPG or WebP).
//   2. Add an entry below. `image` is the path from public/, e.g. "/team/jane.jpg".
//      Leave `image` out and the card shows their initials until a photo is ready.
//   3. `linkedin` is optional.
export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  linkedin?: string;
}

export const team: TeamMember[] = [
  {
    name: "Mushfiqur Rahman",
    role: "Founder and IT consultant",
    image: "/mushfiqur.jpg",
    linkedin: "https://www.linkedin.com/in/itmushfiq/",
  },
];
