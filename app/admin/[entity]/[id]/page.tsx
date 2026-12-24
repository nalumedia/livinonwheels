import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntityForm } from "@/components/admin/entity-form";
import { ImageManager } from "@/components/admin/image-manager";
import { requireAdmin } from "@/lib/admin/auth";
import { ADMIN_ENTITIES, isAdminEntity } from "@/lib/admin/entities";
import { asImages } from "@/lib/images";

export default function AdminEditEntityPage({
  params,
}: {
  params: Promise<{ entity: string; id: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-muted">Loading editor…</p>}>
      <AdminEditEntity params={params} />
    </Suspense>
  );
}

async function AdminEditEntity({
  params,
}: {
  params: Promise<{ entity: string; id: string }>;
}) {
  const { entity: entityKey, id } = await params;
  if (!isAdminEntity(entityKey)) notFound();
  const entity = ADMIN_ENTITIES[entityKey];
  const supabase = await requireAdmin();

  const { data: record, error } = await supabase.from(entity.table).select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!record) notFound();

  const [trips, stops, vehicles, gearlists, gear, stopLinks, vehicleLinks, gearlistLinks, gearLinks] =
    await Promise.all([
      supabase.from("trips").select("id, name").order("name"),
      supabase.from("stops").select("id, name").order("name"),
      supabase.from("vehicles").select("id, name").order("name"),
      supabase.from("gearlists").select("id, name").order("name"),
      supabase.from("gear").select("id, name").order("name"),
      entityKey === "trips"
        ? supabase.from("trip_stops").select("stop_id, sort_order").eq("trip_id", id)
        : Promise.resolve({ data: [] }),
      entityKey === "trips"
        ? supabase.from("trip_vehicles").select("vehicle_id").eq("trip_id", id)
        : Promise.resolve({ data: [] }),
      entityKey === "trips"
        ? supabase.from("trip_gearlists").select("gearlist_id").eq("trip_id", id)
        : Promise.resolve({ data: [] }),
      entityKey === "gearlists"
        ? supabase.from("gearlist_gear").select("gear_id").eq("gearlist_id", id)
        : Promise.resolve({ data: [] }),
    ]);

  const typed = record as Record<string, unknown>;

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-4xl">
        Edit {String(typed[entity.titleField] ?? entity.singular)}
      </h1>
      {entity.hasImages ? (
        <ImageManager
          entityKey={entity.key}
          recordId={id}
          folder={entity.imageFolder ?? entity.key}
          images={asImages(typed.images as string[] | null)}
        />
      ) : null}
      {entity.key === "posts" ? (
        <ImageManager
          entityKey="posts"
          recordId={id}
          folder="posts"
          images={typed.cover_image ? [String(typed.cover_image)] : []}
          coverMode
        />
      ) : null}
      <EntityForm
        entity={entity}
        record={typed}
        trips={trips.data ?? []}
        stops={stops.data ?? []}
        vehicles={vehicles.data ?? []}
        gearlists={gearlists.data ?? []}
        gear={gear.data ?? []}
        selectedStops={(stopLinks.data ?? []).map((link) => ({
          id: link.stop_id,
          sort_order: link.sort_order ?? 0,
        }))}
        selectedVehicles={(vehicleLinks.data ?? []).map((link) => link.vehicle_id)}
        selectedGearlists={(gearlistLinks.data ?? []).map((link) => link.gearlist_id)}
        selectedGear={(gearLinks.data ?? []).map((link) => link.gear_id)}
      />
    </div>
  );
}
