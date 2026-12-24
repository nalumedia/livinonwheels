import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Markdown } from "@/components/markdown";
import { Photo } from "@/components/photo";
import { formatDate } from "@/lib/format";
import { getPostBySlug, getPostSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  if (slugs.length === 0) return [{ slug: "coming-soon" }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  return { title: post.title };
}

export default function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-4 py-12 text-muted">Loading story…</main>}>
      <JournalPost params={params} />
    </Suspense>
  );
}

async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-deep">
        {post.category ?? "Journal"}
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{post.title}</h1>
      {post.subtitle ? <p className="mt-4 text-xl text-muted">{post.subtitle}</p> : null}
      <p className="mt-3 text-sm text-muted">{formatDate(post.published_at?.slice(0, 10))}</p>
      {post.cover_image ? (
        <Photo
          src={post.cover_image}
          alt={post.title}
          priority
          className="mt-8 aspect-[16/10] w-full rounded-[1.6rem]"
        />
      ) : null}
      <div className="mt-8">
        {post.body ? <Markdown content={post.body} /> : <p className="text-muted">This story is still being written.</p>}
      </div>
    </main>
  );
}
