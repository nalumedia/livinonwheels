"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ADMIN_ENTITIES, isAdminEntity, type AdminEntityKey } from "@/lib/admin/entities";
import { requireAdmin } from "@/lib/admin/auth";
import { slugify } from "@/lib/format";

function refreshContent() {
  revalidateTag("content", { expire: 0 });
}

function parseValue(type: string, raw: FormDataEntryValue | null) {
  if (type === "checkbox") return raw === "on" || raw === "true";
  if (raw == null) return null;
  const value = String(raw).trim();
  if (!value) return null;
  if (type === "number") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return value;
}

export async function signOut() {
  const supabase = await (await import("@/lib/supabase/server")).createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveEntity(entityKey: string, id: string | null, formData: FormData) {
  if (!isAdminEntity(entityKey)) throw new Error("Unknown entity");
  const entity = ADMIN_ENTITIES[entityKey];
  const supabase = await requireAdmin();

  const payload: Record<string, unknown> = {};
  for (const field of entity.fields) {
    payload[field.name] = parseValue(field.type, formData.get(field.name));
  }

  if (entity.slugFrom && !payload.slug) {
    payload.slug = slugify(String(payload[entity.slugFrom] ?? ""));
  }

  if (entity.hasPublished && payload.is_published == null) {
    payload.is_published = false;
  }

  let recordId = id;
  if (id) {
    const { error } = await supabase.from(entity.table).update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase.from(entity.table).insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    recordId = data.id as string;
  }

  if (entityKey === "trips" && recordId) {
    await saveTripRelations(recordId, formData);
  }
  if (entityKey === "gearlists" && recordId) {
    await saveGearlistRelations(recordId, formData);
  }

  refreshContent();
  redirect(`/admin/${entityKey}/${recordId}`);
}

export async function deleteEntity(entityKey: string, id: string) {
  if (!isAdminEntity(entityKey)) throw new Error("Unknown entity");
  const supabase = await requireAdmin();
  const { error } = await supabase.from(ADMIN_ENTITIES[entityKey].table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  refreshContent();
  redirect(`/admin/${entityKey}`);
}

export async function togglePublished(entityKey: string, id: string, nextValue: boolean) {
  if (!isAdminEntity(entityKey)) throw new Error("Unknown entity");
  const entity = ADMIN_ENTITIES[entityKey];
  if (!entity.hasPublished) return;
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from(entity.table)
    .update({ is_published: nextValue })
    .eq("id", id);
  if (error) throw new Error(error.message);
  refreshContent();
}

export async function saveImages(entityKey: string, id: string, images: string[]) {
  if (!isAdminEntity(entityKey)) throw new Error("Unknown entity");
  const entity = ADMIN_ENTITIES[entityKey];
  if (!entity.hasImages) return;
  const supabase = await requireAdmin();
  const { error } = await supabase.from(entity.table).update({ images }).eq("id", id);
  if (error) throw new Error(error.message);
  refreshContent();
}

export async function saveCoverImage(id: string, coverImage: string | null) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("posts").update({ cover_image: coverImage }).eq("id", id);
  if (error) throw new Error(error.message);
  refreshContent();
}

async function saveTripRelations(tripId: string, formData: FormData) {
  const supabase = await requireAdmin();
  const stopIds = formData.getAll("stop_ids").map(String);
  const vehicleIds = formData.getAll("vehicle_ids").map(String);
  const gearlistIds = formData.getAll("gearlist_ids").map(String);

  await supabase.from("trip_stops").delete().eq("trip_id", tripId);
  await supabase.from("trip_vehicles").delete().eq("trip_id", tripId);
  await supabase.from("trip_gearlists").delete().eq("trip_id", tripId);

  if (stopIds.length) {
    const { error } = await supabase.from("trip_stops").insert(
      stopIds.map((stop_id, index) => ({
        trip_id: tripId,
        stop_id,
        sort_order: Number(formData.get(`stop_order_${stop_id}`) ?? index),
      })),
    );
    if (error) throw new Error(error.message);
  }

  if (vehicleIds.length) {
    const { error } = await supabase.from("trip_vehicles").insert(
      vehicleIds.map((vehicle_id) => ({ trip_id: tripId, vehicle_id })),
    );
    if (error) throw new Error(error.message);
  }

  if (gearlistIds.length) {
    const { error } = await supabase.from("trip_gearlists").insert(
      gearlistIds.map((gearlist_id) => ({ trip_id: tripId, gearlist_id })),
    );
    if (error) throw new Error(error.message);
  }
}

async function saveGearlistRelations(gearlistId: string, formData: FormData) {
  const supabase = await requireAdmin();
  const gearIds = formData.getAll("gear_ids").map(String);
  await supabase.from("gearlist_gear").delete().eq("gearlist_id", gearlistId);
  if (gearIds.length) {
    const { error } = await supabase.from("gearlist_gear").insert(
      gearIds.map((gear_id) => ({ gearlist_id: gearlistId, gear_id })),
    );
    if (error) throw new Error(error.message);
  }
}

export async function getAdminList(entityKey: AdminEntityKey) {
  const supabase = await requireAdmin();
  const entity = ADMIN_ENTITIES[entityKey];
  const { data, error } = await supabase
    .from(entity.table)
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}
