import Link from "next/link";
import { GearCard, PostCard, RigCard, SourceCard, StopCard, TripCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/section-heading";
import { BRAND } from "@/lib/brand";
import { coverImage } from "@/lib/images";
import { getGear, getPosts, getSources, getStops, getTrips, getVehicles } from "@/lib/queries";

export default async function HomePage() {
  const [trips, stops, rigs, gear, sources, posts] = await Promise.all([
    getTrips(),
    getStops(),
    getVehicles(),
    getGear(),
    getSources(),
    getPosts(),
  ]);

  const heroTrip = trips.find((trip) => coverImage(trip.images)) ?? trips[0];
  const featuredStops = stops.filter((stop) => coverImage(stop.images)).slice(0, 3);
  const featuredRigs = rigs.slice(0, 3);
  const featuredGear = gear.filter((item) => coverImage(item.images)).slice(0, 4);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Photo
            images={heroTrip?.images}
            alt={heroTrip?.name ?? BRAND.name}
            priority
            sizes="100vw"
            fallbackLabel={BRAND.tagline}
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,16,12,0.18),rgba(20,16,12,0.62))]" />
        </div>
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 py-16 text-white sm:px-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-white/80">
            Vanlife journal
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] sm:text-7xl">
            {BRAND.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Trips, overnight stops, sweet rigs, and the gear that makes living on wheels feel like home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/trips"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
            >
              Explore trips
            </Link>
            <Link
              href="/stops"
              className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white"
            >
              Find a stop
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Trips"
          description="Get inspired by amazing trips."
          href="/trips"
        />
        {trips.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trips.slice(0, 3).map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <EmptyState title="Trips are on the way" description="Check back soon for the next adventure." />
        )}
      </section>

      <section className="bg-paper/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Stops"
            description="Incredible places to park your wheels."
            href="/stops"
          />
          {featuredStops.length ? (
            <div className="grid gap-6 md:grid-cols-3">
              {featuredStops.map((stop) => (
                <StopCard key={stop.id} stop={stop} />
              ))}
            </div>
          ) : (
            <EmptyState title="Stops are being mapped" description="The directory will fill in as new camps are added." />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Rigs"
          description="Geek out on some sweet rides."
          href="/rigs"
        />
        {featuredRigs.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {featuredRigs.map((rig) => (
              <RigCard key={rig.id} rig={rig} />
            ))}
          </div>
        ) : (
          <EmptyState title="Rigs coming soon" description="The fleet will show up here." />
        )}
      </section>

      <section className="bg-paper/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Gear"
            description="Everything you need for livin on the road."
            href="/gear"
          />
          {featuredGear.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredGear.map((item) => (
                <GearCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState title="Gear notes coming soon" description="Packing lists and kit reviews will land here." />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Resources & Journal"
          description="Useful road tools and stories from the miles in between."
          href="/guide"
          hrefLabel="Open the guide"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid gap-4">
            {sources.slice(0, 4).map((source) => (
              <SourceCard key={source.id} source={source} />
            ))}
          </div>
          <div>
            {posts.length ? (
              <div className="grid gap-6">
                {posts.slice(0, 2).map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Journal stories coming soon"
                description="Guides, build logs, and road notes will publish here."
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
