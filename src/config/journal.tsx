import { blogPosts } from "./blog-posts";
import type { BlogPost } from "@/types";

type Entry = { id?: string; slug: string; title: string; intro: string; body: string[]; pmid?: string };

export async function allPosts(): Promise<BlogPost[]> {
  const response = await fetch("https://dentalos-journal.vercel.app/api/feed", {
    next: { revalidate: 300 },
  });
  if (!response.ok) throw new Error("Journal unavailable");
  const entries: Entry[] = await response.json();
  return [...blogPosts, ...entries.reverse().map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    date: entry.id?.slice(0, 10) ?? "2026-12-24",
    author: "DentalOS",
    excerpt: entry.intro.split(/(?<=\.) /)[0].slice(0, 170),
    body: <>
      <p>{entry.intro}</p>
      {entry.body.map((text, i) => i % 2 ? <p key={i}>{text}</p> : <h2 key={i}>{text}</h2>)}
      {entry.pmid && <p><a href={`https://pubmed.ncbi.nlm.nih.gov/${entry.pmid}/`}>Read the study on PubMed</a></p>}
    </>,
  }))];
}
