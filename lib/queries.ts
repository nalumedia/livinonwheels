import { createPublicClient } from "@/lib/supabase/public";
import type {
  Expense,
  Gear,
  GearDetail,
  Gearlist,
  GearlistDetail,
  Post,
  Source,
  Stop,
  StopDetail,
  Trip,
  TripCardData,
  TripDetail,
  Vehicle,
  VehicleDetail,
} from "@/lib/types";

function throwIfError(error: { message: string } | null) {
  if (error) throw new Error(error.message);
}

export async function getTrips(): Promise<TripCardData[]> {
  const supabase = createPublicClient();
  const [{ data: trips, error: tripsError }, { data: links, error: linksError }, { data: vehicles, error: vehiclesError }] =
    await Promise.all([
      supabase.from("trips").select("*").eq("is_published", true).order("start_date", { ascending: false, nullsFirst: false }),
      supabase.from("trip_vehicles").select("trip_id, vehicle_id"),
      supabase.from("vehicles").select("id, slug, name, vehicle_type").eq("is_published", true),
    ]);

  throwIfError(tripsError);
  throwIfError(linksError);
  throwIfError(vehiclesError);

  const vehicleMap = new Map((vehicles ?? []).map((vehicle) => [vehicle.id, vehicle]));

  return ((trips ?? []) as Trip[]).map((trip) => ({
    ...trip,
    vehicles: (links ?? [])
      .filter((link) => link.trip_id === trip.id)
      .map((link) => vehicleMap.get(link.vehicle_id))
      .filter((vehicle): vehicle is NonNullable<typeof vehicle> => Boolean(vehicle)),
  }));
}

export async function getTripBySlug(slug: string): Promise<TripDetail | null> {

  const supabase = createPublicClient();
  const { data: trip, error } = await supabase
    .from("trips")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  throwIfError(error);
  if (!trip) return null;

  const [
    { data: stopLinks, error: stopLinksError },
    { data: vehicleLinks, error: vehicleLinksError },
    { data: gearlistLinks, error: gearlistLinksError },
    { data: expenses, error: expensesError },
  ] = await Promise.all([
    supabase.from("trip_stops").select("stop_id, sort_order").eq("trip_id", trip.id).order("sort_order"),
    supabase.from("trip_vehicles").select("vehicle_id").eq("trip_id", trip.id),
    supabase.from("trip_gearlists").select("gearlist_id").eq("trip_id", trip.id),
    supabase.from("expenses").select("*").eq("trip_id", trip.id).order("created_at"),
  ]);

  throwIfError(stopLinksError);
  throwIfError(vehicleLinksError);
  throwIfError(gearlistLinksError);
  throwIfError(expensesError);

  const stopIds = (stopLinks ?? []).map((link) => link.stop_id);
  const vehicleIds = (vehicleLinks ?? []).map((link) => link.vehicle_id);
  const gearlistIds = (gearlistLinks ?? []).map((link) => link.gearlist_id);

  const [
    { data: stops, error: stopsError },
    { data: vehicles, error: vehiclesError },
    { data: gearlists, error: gearlistsError },
    { data: gearLinks, error: gearLinksError },
  ] = await Promise.all([
    stopIds.length
      ? supabase.from("stops").select("*").in("id", stopIds).eq("is_published", true)
      : Promise.resolve({ data: [] as Stop[], error: null }),
    vehicleIds.length
      ? supabase.from("vehicles").select("*").in("id", vehicleIds).eq("is_published", true)
      : Promise.resolve({ data: [] as Vehicle[], error: null }),
    gearlistIds.length
      ? supabase.from("gearlists").select("*").in("id", gearlistIds).eq("is_published", true)
      : Promise.resolve({ data: [] as Gearlist[], error: null }),
    gearlistIds.length
      ? supabase.from("gearlist_gear").select("gearlist_id, gear_id").in("gearlist_id", gearlistIds)
      : Promise.resolve({ data: [] as { gearlist_id: string; gear_id: string }[], error: null }),
  ]);

  throwIfError(stopsError);
  throwIfError(vehiclesError);
  throwIfError(gearlistsError);
  throwIfError(gearLinksError);

  const gearIds = [...new Set((gearLinks ?? []).map((link) => link.gear_id))];
  const { data: gear, error: gearError } = gearIds.length
    ? await supabase.from("gear").select("*").in("id", gearIds).eq("is_published", true)
    : { data: [] as Gear[], error: null };
  throwIfError(gearError);

  const stopMap = new Map(((stops ?? []) as Stop[]).map((stop) => [stop.id, stop]));
  const gearMap = new Map(((gear ?? []) as Gear[]).map((item) => [item.id, item]));

  return {
    ...(trip as Trip),
    stops: (stopLinks ?? [])
      .map((link) => {
        const stop = stopMap.get(link.stop_id);
        return stop ? { ...stop, sort_order: link.sort_order ?? 0 } : null;
      })
      .filter((stop): stop is Stop & { sort_order: number } => Boolean(stop)),
    vehicles: (vehicles ?? []) as Vehicle[],
    gearlists: ((gearlists ?? []) as Gearlist[]).map((gearlist) => ({
      ...gearlist,
      gear: (gearLinks ?? [])
        .filter((link) => link.gearlist_id === gearlist.id)
        .map((link) => gearMap.get(link.gear_id))
        .filter((item): item is Gear => Boolean(item)),
    })),
    expenses: (expenses ?? []) as Expense[],
  };
}

export async function getTripSlugs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("trips").select("slug").eq("is_published", true);
  throwIfError(error);
  return (data ?? []).map((row) => row.slug as string);
}

export async function getStops(): Promise<Stop[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("stops")
    .select("*")
    .eq("is_published", true)
    .order("name");
  throwIfError(error);
  return (data ?? []) as Stop[];
}

export async function getStopBySlug(slug: string): Promise<StopDetail | null> {
  const supabase = createPublicClient();
  const { data: stop, error } = await supabase
    .from("stops")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  throwIfError(error);
  if (!stop) return null;

  const { data: links, error: linksError } = await supabase
    .from("trip_stops")
    .select("trip_id")
    .eq("stop_id", stop.id);
  throwIfError(linksError);

  const tripIds = (links ?? []).map((link) => link.trip_id);
  const { data: trips, error: tripsError } = tripIds.length
    ? await supabase
        .from("trips")
        .select("id, slug, name, start_date, images")
        .in("id", tripIds)
        .eq("is_published", true)
    : { data: [], error: null };
  throwIfError(tripsError);

  return { ...(stop as Stop), trips: trips ?? [] };
}

export async function getStopSlugs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("stops").select("slug").eq("is_published", true);
  throwIfError(error);
  return (data ?? []).map((row) => row.slug as string);
}

export async function getVehicles(): Promise<Vehicle[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("is_published", true)
    .order("name");
  throwIfError(error);
  return (data ?? []) as Vehicle[];
}

export async function getVehicleBySlug(slug: string): Promise<VehicleDetail | null> {
  const supabase = createPublicClient();
  const { data: vehicle, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  throwIfError(error);
  if (!vehicle) return null;

  const { data: links, error: linksError } = await supabase
    .from("trip_vehicles")
    .select("trip_id")
    .eq("vehicle_id", vehicle.id);
  throwIfError(linksError);

  const tripIds = (links ?? []).map((link) => link.trip_id);
  const { data: trips, error: tripsError } = tripIds.length
    ? await supabase
        .from("trips")
        .select("id, slug, name, start_date, images")
        .in("id", tripIds)
        .eq("is_published", true)
    : { data: [], error: null };
  throwIfError(tripsError);

  return { ...(vehicle as Vehicle), trips: trips ?? [] };
}

export async function getVehicleSlugs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("vehicles").select("slug").eq("is_published", true);
  throwIfError(error);
  return (data ?? []).map((row) => row.slug as string);
}

export async function getGear(): Promise<Gear[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("gear")
    .select("*")
    .eq("is_published", true)
    .order("name");
  throwIfError(error);
  return (data ?? []) as Gear[];
}

export async function getGearBySlug(slug: string): Promise<GearDetail | null> {
  const supabase = createPublicClient();
  const { data: gear, error } = await supabase
    .from("gear")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  throwIfError(error);
  if (!gear) return null;

  const { data: links, error: linksError } = await supabase
    .from("gearlist_gear")
    .select("gearlist_id")
    .eq("gear_id", gear.id);
  throwIfError(linksError);

  const gearlistIds = (links ?? []).map((link) => link.gearlist_id);
  const { data: gearlists, error: gearlistsError } = gearlistIds.length
    ? await supabase
        .from("gearlists")
        .select("id, slug, name")
        .in("id", gearlistIds)
        .eq("is_published", true)
    : { data: [], error: null };
  throwIfError(gearlistsError);

  return { ...(gear as Gear), gearlists: gearlists ?? [] };
}

export async function getGearSlugs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("gear").select("slug").eq("is_published", true);
  throwIfError(error);
  return (data ?? []).map((row) => row.slug as string);
}

export async function getGearlists(): Promise<GearlistDetail[]> {
  const supabase = createPublicClient();
  const [{ data: gearlists, error }, { data: links, error: linksError }, { data: gear, error: gearError }, { data: tripLinks, error: tripLinksError }, { data: trips, error: tripsError }] =
    await Promise.all([
      supabase.from("gearlists").select("*").eq("is_published", true).order("name"),
      supabase.from("gearlist_gear").select("gearlist_id, gear_id"),
      supabase.from("gear").select("*").eq("is_published", true),
      supabase.from("trip_gearlists").select("trip_id, gearlist_id"),
      supabase.from("trips").select("id, slug, name").eq("is_published", true),
    ]);

  throwIfError(error);
  throwIfError(linksError);
  throwIfError(gearError);
  throwIfError(tripLinksError);
  throwIfError(tripsError);

  const gearMap = new Map(((gear ?? []) as Gear[]).map((item) => [item.id, item]));
  const tripMap = new Map((trips ?? []).map((trip) => [trip.id, trip]));

  return ((gearlists ?? []) as Gearlist[]).map((gearlist) => ({
    ...gearlist,
    gear: (links ?? [])
      .filter((link) => link.gearlist_id === gearlist.id)
      .map((link) => gearMap.get(link.gear_id))
      .filter((item): item is Gear => Boolean(item)),
    trips: (tripLinks ?? [])
      .filter((link) => link.gearlist_id === gearlist.id)
      .map((link) => tripMap.get(link.trip_id))
      .filter((trip): trip is NonNullable<typeof trip> => Boolean(trip)),
  }));
}

export async function getGearlistBySlug(slug: string): Promise<GearlistDetail | null> {
  const lists = await getGearlists();
  return lists.find((list) => list.slug === slug) ?? null;
}

export async function getGearlistSlugs() {
  const lists = await getGearlists();
  return lists.map((list) => list.slug);
}

export async function getSources(): Promise<Source[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("sources")
    .select("*")
    .eq("is_published", true)
    .order("name");
  throwIfError(error);
  return (data ?? []) as Source[];
}

export async function getPosts(): Promise<Post[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false, nullsFirst: false });
  throwIfError(error);
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  throwIfError(error);
  return (data as Post | null) ?? null;
}

export async function getPostSlugs() {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("posts").select("slug").eq("is_published", true);
  throwIfError(error);
  return (data ?? []).map((row) => row.slug as string);
}
