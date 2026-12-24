export type JsonImageList = string[] | null;

export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  vehicle_type: string | null;
  mpg: number | null;
  notes: string | null;
  images: JsonImageList;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Trip = {
  id: string;
  slug: string;
  name: string;
  start_date: string | null;
  end_date: string | null;
  num_days: number | null;
  miles: number | null;
  driving_hours: number | null;
  pct_driving: number | null;
  trip_cost: number | null;
  status: string | null;
  notes: string | null;
  images: JsonImageList;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Stop = {
  id: string;
  slug: string;
  name: string;
  latitude: number | null;
  longitude: number | null;
  street: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  notes: string | null;
  status: string | null;
  images: JsonImageList;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Gear = {
  id: string;
  slug: string;
  name: string;
  price: number | null;
  link: string | null;
  category: string | null;
  notes: string | null;
  status: string | null;
  images: JsonImageList;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Gearlist = {
  id: string;
  slug: string;
  name: string;
  notes: string | null;
  status: string | null;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Expense = {
  id: string;
  trip_id: string | null;
  name: string;
  cost: number | null;
  notes: string | null;
  status: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type Source = {
  id: string;
  slug: string;
  name: string;
  url: string | null;
  notes: string | null;
  status: string | null;
  is_published: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string | null;
  body: string | null;
  cover_image: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type TripStop = {
  trip_id: string;
  stop_id: string;
  sort_order: number | null;
};

export type TripVehicle = {
  trip_id: string;
  vehicle_id: string;
};

export type TripGearlist = {
  trip_id: string;
  gearlist_id: string;
};

export type GearlistGear = {
  gearlist_id: string;
  gear_id: string;
};

export type TripCardData = Trip & {
  vehicles: Pick<Vehicle, "id" | "slug" | "name" | "vehicle_type">[];
};

export type TripDetail = Trip & {
  vehicles: Vehicle[];
  stops: (Stop & { sort_order: number })[];
  gearlists: (Gearlist & { gear: Gear[] })[];
  expenses: Expense[];
};

export type StopDetail = Stop & {
  trips: Pick<Trip, "id" | "slug" | "name" | "start_date" | "images">[];
};

export type VehicleDetail = Vehicle & {
  trips: Pick<Trip, "id" | "slug" | "name" | "start_date" | "images">[];
};

export type GearDetail = Gear & {
  gearlists: Pick<Gearlist, "id" | "slug" | "name">[];
};

export type GearlistDetail = Gearlist & {
  gear: Gear[];
  trips: Pick<Trip, "id" | "slug" | "name">[];
};
