// Pull question-and-answer pairs out of a post's Markdown so the FAQ section
// readers see is also published as FAQPage schema (AEO). A FAQ section is an
// H2 ending in "Questions" or containing "FAQ"; each H3 ending in "?" under it
// is a question, and the text up to the next heading is its answer.
export type Faq = { question: string; answer: string };

const plain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__|\*|_)(\S[\s\S]*?\S|\S)\1/g, "$2")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\s+/g, " ")
    .trim();

export function extractFaqs(body = ""): Faq[] {
  const faqs: Faq[] = [];
  let inFaq = false;
  let current: { question: string; lines: string[] } | null = null;
  const flush = () => {
    if (current) {
      const answer = plain(current.lines.join("\n"));
      if (answer) faqs.push({ question: current.question, answer });
    }
    current = null;
  };
  let fenced = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const heading = !fenced && line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      const level = heading[1].length;
      const text = plain(heading[2]);
      if (level <= 2) {
        flush();
        inFaq = level === 2 && /(questions$|\bfaqs?\b)/i.test(text);
        continue;
      }
      if (inFaq && level === 3) {
        flush();
        if (text.endsWith("?")) current = { question: text, lines: [] };
        continue;
      }
      if (level === 3) flush();
    }
    if (current) current.lines.push(line);
  }
  flush();
  return faqs;
}
