import { PostCard, SourceCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { getPosts, getSources } from "@/lib/queries";

export const metadata = {
  title: "Guide",
  description: "Useful road and camping resources, plus published guides.",
};

export default async function GuidePage() {
  const [sources, posts] = await Promise.all([getSources(), getPosts()]);
  const guides = posts.filter((post) => (post.category ?? "").toLowerCase() !== "journal");

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Guide"
        description="Useful road and camping resources, plus published guides and build notes."
      />

      <section>
        <h2 className="mb-6 font-serif text-3xl">Resources</h2>
        {sources.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {sources.map((source) => (
              <SourceCard key={source.id} source={source} />
            ))}
          </div>
        ) : (
          <EmptyState title="No resources yet" description="Camping tools and road links will land here." />
        )}
      </section>

      <section className="mt-16">
        <h2 className="mb-6 font-serif text-3xl">Guides & journal</h2>
        {guides.length || posts.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {(guides.length ? guides : posts).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No published guides yet"
            description="When journal posts go live, they will show up here too."
          />
        )}
      </section>
    </main>
  );
}
