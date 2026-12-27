// Client video testimonials, shown on the home page and /testimonials/.
// Add real clients only: name, position, portrait and YouTube link or ID.
export interface VideoTestimonial {
  name: string;
  position: string;
  thumbnail: string;
  youtubeId?: string;
  youtubeUrl?: string;
  /** One or two sentences on the working relationship. */
  note?: string;
}

// Accept a full YouTube/Shorts link or a video ID. Missing links never redirect.
export function getYoutubeId(value?: string): string | undefined {
  if (!value) return undefined;
  if (/^[\w-]{11}$/.test(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    const parts = url.pathname.split("/").filter(Boolean);
    const id =
      host === "youtu.be"
        ? parts[0]
        : ["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(
              host,
            )
          ? ["shorts", "embed", "live"].includes(parts[0])
            ? parts[1]
            : url.searchParams.get("v")
          : undefined;
    return id && /^[\w-]{11}$/.test(id) ? id : undefined;
  } catch {
    return undefined;
  }
}

export const videoTestimonials: VideoTestimonial[] = [
  {
    name: "Sherisse Cohen",
    youtubeId: "4VJQ3iTQ3ZU",
    position: "Sydney psychologist",
    thumbnail: "/images/Sherisse Cohen.jpeg",
    note: "I worked with Sherisse for around two years. She recorded a short video about it.",
  },
];
