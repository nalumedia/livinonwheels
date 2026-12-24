import Link from "next/link";
import { notFound } from "next/navigation";
import { GearCard } from "@/components/cards";
import { getGearlistBySlug, getGearlistSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getGearlistSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const list = await getGearlistBySlug(slug);
  if (!list) notFound();
  return { title: list.name };
}

export default async function GearlistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const list = await getGearlistBySlug(slug);
  if (!list) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-deep">Gearlist</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{list.name}</h1>
      {list.notes ? <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/85">{list.notes}</p> : null}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.gear.map((item) => (
          <GearCard key={item.id} item={item} />
        ))}
      </div>

      {list.trips.length ? (
        <section className="mt-12">
          <h2 className="mb-4 font-serif text-3xl">Used on these trips</h2>
          <div className="flex flex-wrap gap-3">
            {list.trips.map((trip) => (
              <Link
                key={trip.id}
                href={`/trips/${trip.slug}`}
                className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium"
              >
                {trip.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
