export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "datetime"
  | "url"
  | "checkbox"
  | "select";

export type AdminField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
};

export type AdminEntityKey =
  | "trips"
  | "stops"
  | "vehicles"
  | "gear"
  | "gearlists"
  | "expenses"
  | "sources"
  | "posts";

export type AdminEntity = {
  key: AdminEntityKey;
  table: AdminEntityKey;
  label: string;
  singular: string;
  titleField: string;
  slugFrom?: string;
  hasPublished: boolean;
  hasImages: boolean;
  imageFolder?: string;
  fields: AdminField[];
};

export const ADMIN_ENTITIES: Record<AdminEntityKey, AdminEntity> = {
  trips: {
    key: "trips",
    table: "trips",
    label: "Trips",
    singular: "Trip",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: true,
    imageFolder: "trips",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "start_date", label: "Start date", type: "date" },
      { name: "end_date", label: "End date", type: "date" },
      { name: "num_days", label: "Days", type: "number" },
      { name: "miles", label: "Miles", type: "number" },
      { name: "driving_hours", label: "Driving hours", type: "number" },
      { name: "pct_driving", label: "Percent driving", type: "number" },
      { name: "trip_cost", label: "Trip cost", type: "number" },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  stops: {
    key: "stops",
    table: "stops",
    label: "Stops",
    singular: "Stop",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: true,
    imageFolder: "stops",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "street", label: "Street", type: "text" },
      { name: "city", label: "City", type: "text" },
      { name: "state", label: "State", type: "text" },
      { name: "zip", label: "ZIP", type: "text" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  vehicles: {
    key: "vehicles",
    table: "vehicles",
    label: "Rigs",
    singular: "Rig",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: true,
    imageFolder: "vehicles",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "vehicle_type", label: "Type", type: "text" },
      { name: "mpg", label: "MPG", type: "number" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  gear: {
    key: "gear",
    table: "gear",
    label: "Gear",
    singular: "Gear item",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: true,
    imageFolder: "gear",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "category", label: "Category", type: "text" },
      { name: "price", label: "Price", type: "number" },
      { name: "link", label: "Product link", type: "url" },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  gearlists: {
    key: "gearlists",
    table: "gearlists",
    label: "Gearlists",
    singular: "Gearlist",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: false,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  expenses: {
    key: "expenses",
    table: "expenses",
    label: "Expenses",
    singular: "Expense",
    titleField: "name",
    hasPublished: false,
    hasImages: false,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "trip_id", label: "Trip", type: "select", required: true },
      { name: "cost", label: "Cost", type: "number" },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
  },
  sources: {
    key: "sources",
    table: "sources",
    label: "Sources",
    singular: "Source",
    titleField: "name",
    slugFrom: "name",
    hasPublished: true,
    hasImages: false,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "url", label: "URL", type: "url" },
      { name: "status", label: "Status", type: "text" },
      { name: "notes", label: "Notes", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  posts: {
    key: "posts",
    table: "posts",
    label: "Posts",
    singular: "Post",
    titleField: "title",
    slugFrom: "title",
    hasPublished: true,
    hasImages: false,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "category", label: "Category", type: "text" },
      { name: "cover_image", label: "Cover image URL", type: "url" },
      { name: "published_at", label: "Published at", type: "datetime" },
      { name: "body", label: "Body (Markdown)", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
};

export const ADMIN_NAV = Object.values(ADMIN_ENTITIES);

export function isAdminEntity(value: string): value is AdminEntityKey {
  return value in ADMIN_ENTITIES;
}
