import { TripCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { getTrips } from "@/lib/queries";

export const metadata = {
  title: "Trips",
  description: "Get inspired by amazing trips.",
};

export default async function TripsPage() {
  const trips = await getTrips();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading title="Trips" description="Get inspired by amazing trips." />
      {trips.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <EmptyState title="No trips published yet" description="New adventures will show up here." />
      )}
    </main>
  );
}
