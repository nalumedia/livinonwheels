import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntityForm } from "@/components/admin/entity-form";
import { requireAdmin } from "@/lib/admin/auth";
import { ADMIN_ENTITIES, isAdminEntity } from "@/lib/admin/entities";

export default function AdminNewEntityPage({
  params,
}: {
  params: Promise<{ entity: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-muted">Loading form…</p>}>
      <AdminNewEntity params={params} />
    </Suspense>
  );
}

async function AdminNewEntity({ params }: { params: Promise<{ entity: string }> }) {
  const { entity: entityKey } = await params;
  if (!isAdminEntity(entityKey)) notFound();
  const entity = ADMIN_ENTITIES[entityKey];
  const supabase = await requireAdmin();

  const [trips, stops, vehicles, gearlists, gear] = await Promise.all([
    supabase.from("trips").select("id, name").order("name"),
    supabase.from("stops").select("id, name").order("name"),
    supabase.from("vehicles").select("id, name").order("name"),
    supabase.from("gearlists").select("id, name").order("name"),
    supabase.from("gear").select("id, name").order("name"),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-4xl">New {entity.singular.toLowerCase()}</h1>
      <EntityForm
        entity={entity}
        trips={trips.data ?? []}
        stops={stops.data ?? []}
        vehicles={vehicles.data ?? []}
        gearlists={gearlists.data ?? []}
        gear={gear.data ?? []}
      />
    </div>
  );
}
