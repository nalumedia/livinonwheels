import { PostCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { getPosts } from "@/lib/queries";

export const metadata = {
  title: "Journal",
  description: "Stories, guides, and build logs from life on wheels.",
};

export default async function JournalPage() {
  const posts = await getPosts();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Journal"
        description="Stories, guides, and build logs from life on wheels."
      />
      {posts.length ? (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="The journal is just getting started"
          description="Published stories will appear here as soon as they go live."
        />
      )}
    </main>
  );
}
