import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { Photo } from "@/components/photo";
import { formatAddress, formatDate, mapsUrl } from "@/lib/format";
import { getStopBySlug, getStopSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getStopSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stop = await getStopBySlug(slug);
  if (!stop) notFound();
  return { title: stop.name };
}

export default async function StopDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stop = await getStopBySlug(slug);
  if (!stop) notFound();

  const address = formatAddress(stop);
  const map = mapsUrl(stop);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-deep">Stop</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{stop.name}</h1>
      <p className="mt-3 text-muted">{address ?? "Address coming soon"}</p>

      <div className="mt-8">
        <Gallery images={stop.images} alt={stop.name} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section>
          {stop.notes ? (
            <>
              <h2 className="font-serif text-3xl">Notes</h2>
              <p className="mt-4 whitespace-pre-wrap text-lg leading-8 text-ink/85">{stop.notes}</p>
            </>
          ) : (
            <p className="text-muted">Notes for this stop are still being written.</p>
          )}
        </section>
        <aside className="rounded-[1.4rem] border border-line bg-paper p-5">
          <h2 className="font-serif text-2xl">Find it</h2>
          <dl className="mt-4 space-y-3 text-sm">
            {address ? (
              <div>
                <dt className="text-muted">Address</dt>
                <dd>{address}</dd>
              </div>
            ) : null}
            {stop.latitude != null && stop.longitude != null ? (
              <div>
                <dt className="text-muted">Coordinates</dt>
                <dd>
                  {stop.latitude}, {stop.longitude}
                </dd>
              </div>
            ) : null}
          </dl>
          {map ? (
            <a
              href={map}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
            >
              Open in Google Maps
            </a>
          ) : null}
        </aside>
      </div>

      {stop.trips.length ? (
        <section className="mt-12">
          <h2 className="mb-6 font-serif text-3xl">Linked trips</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {stop.trips.map((trip) => (
              <Link
                key={trip.id}
                href={`/trips/${trip.slug}`}
                className="flex overflow-hidden rounded-[1.3rem] border border-line bg-paper"
              >
                <Photo images={trip.images} alt={trip.name} className="h-28 w-36 shrink-0" fallbackLabel={trip.name} />
                <div className="p-4">
                  <h3 className="font-serif text-xl">{trip.name}</h3>
                  <p className="mt-1 text-sm text-muted">{formatDate(trip.start_date) ?? "Trip notes"}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
