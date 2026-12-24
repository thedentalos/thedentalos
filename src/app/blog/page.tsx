export const revalidate = 300;
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Intro, Invitation, JsonLd } from "@/components/site/Common";
import { allPosts } from "@/config/journal";
import { blogIndexMetadata, breadcrumbSchema } from "@/config/seo";

export const metadata = blogIndexMetadata;

export default async function BlogIndexPage() {
  const blogPosts = await allPosts();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Clinic guides", path: "/blog" },
        ])}
      />
      <Intro
        label="Clinic guides"
        title={
          <>
            Practical guides for <em>dental teams.</em>
          </>
        }
      >
        Ideas to try at the front desk, from checking your Google listing to tracking whether reminders
        help patients attend.
      </Intro>
      <div className="wrap guide-list">
        {[...blogPosts].reverse().map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="text-link">
              Read guide <ArrowRight size={18} />
            </span>
          </Link>
        ))}
      </div>
      <Invitation />
    </>
  );
}
