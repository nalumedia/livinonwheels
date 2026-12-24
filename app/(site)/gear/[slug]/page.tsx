import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { formatMoney } from "@/lib/format";
import { getGearBySlug, getGearSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getGearSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getGearBySlug(slug);
  if (!item) notFound();
  return { title: item.name };
}

export default async function GearDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getGearBySlug(slug);
  if (!item) notFound();

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-deep">Gear</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{item.name}</h1>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {item.category ? <span className="rounded-full bg-paper px-3 py-1.5">{item.category}</span> : null}
        {item.price != null ? <span className="rounded-full bg-paper px-3 py-1.5">{formatMoney(item.price)}</span> : null}
      </div>

      <div className="mt-8">
        <Gallery images={item.images} alt={item.name} />
      </div>

      {item.notes ? (
        <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-ink/85">{item.notes}</p>
      ) : (
        <p className="mt-8 text-muted">Notes for this piece of kit are still being written.</p>
      )}

      {item.link ? (
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
        >
          View product
        </a>
      ) : null}

      {item.gearlists.length ? (
        <section className="mt-12">
          <h2 className="mb-4 font-serif text-3xl">On these gearlists</h2>
          <div className="flex flex-wrap gap-3">
            {item.gearlists.map((list) => (
              <Link
                key={list.id}
                href={`/gearlists/${list.slug}`}
                className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium"
              >
                {list.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
