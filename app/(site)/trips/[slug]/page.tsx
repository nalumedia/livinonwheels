import Link from "next/link";
import { notFound } from "next/navigation";
import { GearCard, RigCard, StopCard } from "@/components/cards";
import { Gallery } from "@/components/gallery";
import { formatDateRange, formatDays, formatMoney, formatNumber } from "@/lib/format";
import { getTripBySlug, getTripSlugs } from "@/lib/queries";

export async function generateStaticParams() {
  const slugs = await getTripSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = await getTripBySlug(slug);
  if (!trip) notFound();
  return { title: trip.name };
}

export default async function TripDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = await getTripBySlug(slug);
  if (!trip) notFound();

  const expenseTotal = trip.expenses.reduce((sum, expense) => sum + Number(expense.cost ?? 0), 0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-deep">Trip</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{trip.name}</h1>
      <p className="mt-3 text-muted">
        {formatDateRange(trip.start_date, trip.end_date) ?? "Dates coming soon"}
      </p>

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        {trip.num_days != null ? <Stat label={formatDays(trip.num_days) ?? ""} /> : null}
        {trip.miles != null ? <Stat label={`${formatNumber(trip.miles)} miles`} /> : null}
        {trip.driving_hours ? <Stat label={`${formatNumber(trip.driving_hours, 1)} driving hours`} /> : null}
        {trip.trip_cost != null ? <Stat label={formatMoney(trip.trip_cost) ?? ""} /> : null}
        {trip.vehicles.map((vehicle) => (
          <Link key={vehicle.id} href={`/rigs/${vehicle.slug}`}>
            <Stat label={vehicle.name} />
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Gallery images={trip.images} alt={trip.name} />
      </div>

      {trip.notes ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="font-serif text-3xl">Notes from the road</h2>
          <p className="mt-4 whitespace-pre-wrap text-lg leading-8 text-ink/85">{trip.notes}</p>
        </section>
      ) : null}

      {trip.stops.length ? (
        <section className="mt-12">
          <h2 className="mb-6 font-serif text-3xl">Stops</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trip.stops.map((stop) => (
              <StopCard key={stop.id} stop={stop} />
            ))}
          </div>
        </section>
      ) : null}

      {trip.vehicles.length ? (
        <section className="mt-12">
          <h2 className="mb-6 font-serif text-3xl">Rigs</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {trip.vehicles.map((vehicle) => (
              <RigCard key={vehicle.id} rig={vehicle} />
            ))}
          </div>
        </section>
      ) : null}

      {trip.gearlists.length ? (
        <section className="mt-12 space-y-8">
          <h2 className="font-serif text-3xl">Gearlists & gear</h2>
          {trip.gearlists.map((list) => (
            <div key={list.id}>
              <div className="mb-4 flex items-end justify-between gap-3">
                <h3 className="font-serif text-2xl">{list.name}</h3>
                <Link href={`/gearlists/${list.slug}`} className="text-sm font-semibold text-blue-deep">
                  Open list
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {list.gear.map((item) => (
                  <GearCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {trip.expenses.length ? (
        <section className="mt-12">
          <h2 className="mb-6 font-serif text-3xl">Expenses</h2>
          <div className="overflow-hidden rounded-[1.4rem] border border-line bg-paper">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Item</th>
                  <th className="px-4 py-3 font-medium">Notes</th>
                  <th className="px-4 py-3 text-right font-medium">Cost</th>
                </tr>
              </thead>
              <tbody>
                {trip.expenses.map((expense) => (
                  <tr key={expense.id} className="border-t border-line">
                    <td className="px-4 py-3 font-medium">{expense.name}</td>
                    <td className="px-4 py-3 text-muted">{expense.notes ?? "—"}</td>
                    <td className="px-4 py-3 text-right">{formatMoney(expense.cost) ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-line bg-canvas/70">
                  <td className="px-4 py-3 font-semibold" colSpan={2}>
                    Logged total
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">{formatMoney(expenseTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      ) : null}
    </main>
  );
}

function Stat({ label }: { label: string }) {
  return <span className="rounded-full bg-paper px-3 py-1.5 shadow-sm">{label}</span>;
}
