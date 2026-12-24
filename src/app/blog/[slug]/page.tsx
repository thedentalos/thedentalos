export const revalidate = 300;
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Invitation, JsonLd } from "@/components/site/Common";
import { allPosts } from "@/config/journal";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/config/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const blogPosts = await allPosts();
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  const post = (await allPosts()).find((p) => p.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: Props) {
  const post = await getPost(props);
  return pageMeta(`/blog/${post.slug}`, post.title, post.excerpt, post.date);
}

export default async function BlogPostPage(props: Props) {
  const post = await getPost(props);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Clinic guides", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={articleSchema(post)} />
      <article className="wrap section guide">
        <Link className="text-link" href="/blog">
          <ArrowLeft size={18} /> All clinic guides
        </Link>
        <h1>{post.title}</h1>
        <p>
          By {post.author} ·{" "}
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}
          </time>
        </p>
        <div className="article-body">
          {post.body}
          <h2>Next steps for your clinic</h2>
          <p>
            Explore <Link href="/services">DentalOS services</Link> and <Link href="/results">clinic case studies</Link>. See <Link href="/pricing">the free audit and monthly plans</Link> or{" "}
            <Link href="/contact">talk to our team</Link> about the part of your booking process you’d
            like to change.
          </p>
        </div>
      </article>
      <Invitation />
    </>
  );
}
