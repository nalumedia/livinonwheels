import Link from "next/link";
import { Photo } from "@/components/photo";
import { excerpt, formatDate, formatDateRange, formatDays, formatMoney, formatNumber } from "@/lib/format";
import type { Gear, GearlistDetail, Post, Source, Stop, TripCardData, Vehicle } from "@/lib/types";

export function TripCard({ trip }: { trip: TripCardData }) {
  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow)] transition hover:-translate-y-0.5"
    >
      <Photo
        images={trip.images}
        alt={trip.name}
        fallbackLabel={trip.name}
        className="aspect-[4/3] w-full"
      />
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl leading-tight">{trip.name}</h3>
          {trip.trip_cost != null ? (
            <span className="rounded-full bg-canvas px-2.5 py-1 text-xs font-semibold text-muted">
              {formatMoney(trip.trip_cost)}
            </span>
          ) : null}
        </div>
        <p className="text-sm text-muted">
          {formatDateRange(trip.start_date, trip.end_date) ?? "Dates coming soon"}
        </p>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-ink/80">
          {trip.num_days != null ? (
            <span className="rounded-full bg-canvas px-2.5 py-1">
              {formatDays(trip.num_days)}
            </span>
          ) : null}
          {trip.miles != null ? (
            <span className="rounded-full bg-canvas px-2.5 py-1">
              {formatNumber(trip.miles)} mi
            </span>
          ) : null}
          {trip.vehicles.map((vehicle) => (
            <span key={vehicle.id} className="rounded-full bg-[#e7f1ea] px-2.5 py-1 text-green-deep">
              {vehicle.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function StopCard({ stop }: { stop: Stop }) {
  const place = [stop.city, stop.state].filter(Boolean).join(", ");
  return (
    <Link
      href={`/stops/${stop.slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow)] transition hover:-translate-y-0.5"
    >
      <Photo
        images={stop.images}
        alt={stop.name}
        fallbackLabel={stop.name}
        className="aspect-[4/3] w-full"
      />
      <div className="space-y-2 p-5">
        <h3 className="font-serif text-2xl leading-tight">{stop.name}</h3>
        <p className="text-sm text-muted">{place || "Location notes inside"}</p>
        {stop.notes ? <p className="text-sm leading-6 text-ink/80">{excerpt(stop.notes, 110)}</p> : null}
      </div>
    </Link>
  );
}

export function RigCard({ rig }: { rig: Vehicle }) {
  return (
    <Link
      href={`/rigs/${rig.slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow)] transition hover:-translate-y-0.5"
    >
      <Photo
        images={rig.images}
        alt={rig.name}
        fallbackLabel={rig.name}
        className="aspect-[16/10] w-full"
      />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-2xl">{rig.name}</h3>
          {rig.vehicle_type ? (
            <span className="rounded-full bg-[#e7f3f8] px-2.5 py-1 text-xs font-semibold text-blue-deep">
              {rig.vehicle_type}
            </span>
          ) : null}
        </div>
        {rig.mpg != null ? (
          <p className="text-sm text-muted">{formatNumber(rig.mpg, 1)} MPG</p>
        ) : (
          <p className="text-sm text-muted">MPG notes coming soon</p>
        )}
      </div>
    </Link>
  );
}

export function GearCard({ item }: { item: Gear }) {
  return (
    <Link
      href={`/gear/${item.slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow)] transition hover:-translate-y-0.5"
    >
      <Photo
        images={item.images}
        alt={item.name}
        fallbackLabel={item.name}
        className="aspect-square w-full"
      />
      <div className="space-y-2 p-5">
        <h3 className="font-serif text-xl leading-tight">{item.name}</h3>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-muted">
          {item.category ? <span>{item.category}</span> : null}
          {item.price != null ? <span>{formatMoney(item.price)}</span> : null}
        </div>
      </div>
    </Link>
  );
}

export function GearlistCard({ list }: { list: GearlistDetail }) {
  return (
    <Link
      href={`/gearlists/${list.slug}`}
      className="rounded-[1.5rem] border border-line bg-paper p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-deep">Gearlist</p>
      <h3 className="mt-2 font-serif text-2xl">{list.name}</h3>
      <p className="mt-2 text-sm text-muted">{list.gear.length} items packed</p>
      {list.notes ? <p className="mt-3 text-sm leading-6 text-ink/80">{excerpt(list.notes, 120)}</p> : null}
    </Link>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow)]"
    >
      <Photo
        src={post.cover_image}
        alt={post.title}
        fallbackLabel={post.title}
        className="aspect-[16/10] w-full"
      />
      <div className="space-y-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-deep">
          {post.category ?? "Journal"}
        </p>
        <h3 className="font-serif text-2xl leading-tight">{post.title}</h3>
        {post.subtitle ? <p className="text-sm text-muted">{post.subtitle}</p> : null}
        <p className="text-xs text-muted">{formatDate(post.published_at?.slice(0, 10))}</p>
      </div>
    </Link>
  );
}

export function SourceCard({ source }: { source: Source }) {
  const content = (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-deep">Resource</p>
      <h3 className="mt-2 font-serif text-2xl">{source.name}</h3>
      {source.notes ? <p className="mt-2 text-sm leading-6 text-muted">{source.notes}</p> : null}
      {source.url ? (
        <p className="mt-4 text-sm font-semibold text-blue-deep">Visit site →</p>
      ) : (
        <p className="mt-4 text-sm text-muted">Link coming soon</p>
      )}
    </>
  );

  if (source.url) {
    return (
      <a
        href={source.url}
        target="_blank"
        rel="noreferrer"
        className="rounded-[1.5rem] border border-line bg-paper p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5"
      >
        {content}
      </a>
    );
  }

  return <div className="rounded-[1.5rem] border border-line bg-paper p-5 shadow-[var(--shadow)]">{content}</div>;
}
