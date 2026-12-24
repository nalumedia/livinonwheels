import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { Photo } from "@/components/photo";
import { formatDate, formatNumber } from "@/lib/format";
import { getVehicleBySlug, getVehicleSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getVehicleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rig = await getVehicleBySlug(slug);
  if (!rig) notFound();
  return { title: rig.name };
}

export default async function RigDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rig = await getVehicleBySlug(slug);
  if (!rig) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-deep">Rig</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{rig.name}</h1>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {rig.vehicle_type ? (
          <span className="rounded-full bg-[#e7f3f8] px-3 py-1.5 font-semibold text-blue-deep">
            {rig.vehicle_type}
          </span>
        ) : null}
        {rig.mpg != null ? (
          <span className="rounded-full bg-paper px-3 py-1.5">{formatNumber(rig.mpg, 1)} MPG</span>
        ) : null}
      </div>

      <div className="mt-8">
        <Gallery images={rig.images} alt={rig.name} />
      </div>

      {rig.notes ? (
        <p className="mt-8 max-w-3xl whitespace-pre-wrap text-lg leading-8 text-ink/85">{rig.notes}</p>
      ) : (
        <p className="mt-8 text-muted">Build notes for this rig are still being written.</p>
      )}

      {rig.trips.length ? (
        <section className="mt-12">
          <h2 className="mb-6 font-serif text-3xl">Linked trips</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {rig.trips.map((trip) => (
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
