import { saveEntity } from "@/app/admin/actions";
import type { AdminEntity } from "@/lib/admin/entities";

type Option = { id: string; name: string };

export function EntityForm({
  entity,
  record,
  trips = [],
  stops = [],
  vehicles = [],
  gearlists = [],
  gear = [],
  selectedStops = [],
  selectedVehicles = [],
  selectedGearlists = [],
  selectedGear = [],
}: {
  entity: AdminEntity;
  record?: Record<string, unknown> | null;
  trips?: Option[];
  stops?: Option[];
  vehicles?: Option[];
  gearlists?: Option[];
  gear?: Option[];
  selectedStops?: { id: string; sort_order: number }[];
  selectedVehicles?: string[];
  selectedGearlists?: string[];
  selectedGear?: string[];
}) {
  const action = saveEntity.bind(null, entity.key, (record?.id as string | undefined) ?? null);

  return (
    <form action={action} className="space-y-5 rounded-[1.4rem] border border-line bg-paper p-5">
      <div className="grid gap-4 md:grid-cols-2">
        {entity.fields.map((field) => {
          const value = record?.[field.name];
          if (field.type === "checkbox") {
            return (
              <label key={field.name} className="flex items-center gap-3 text-sm font-medium md:col-span-2">
                <input
                  type="checkbox"
                  name={field.name}
                  defaultChecked={value == null ? true : Boolean(value)}
                />
                {field.label}
              </label>
            );
          }

          if (field.type === "textarea") {
            return (
              <label key={field.name} className="block text-sm font-medium md:col-span-2">
                {field.label}
                <textarea
                  name={field.name}
                  defaultValue={value == null ? "" : String(value)}
                  rows={field.name === "body" ? 16 : 6}
                  className="mt-1 w-full rounded-xl border border-line bg-canvas px-4 py-3 outline-none ring-blue focus:ring-2"
                />
              </label>
            );
          }

          if (field.type === "select") {
            return (
              <label key={field.name} className="block text-sm font-medium">
                {field.label}
                <select
                  name={field.name}
                  required={field.required}
                  defaultValue={value == null ? "" : String(value)}
                  className="mt-1 h-12 w-full rounded-xl border border-line bg-canvas px-4 outline-none ring-blue focus:ring-2"
                >
                  <option value="">Select a trip</option>
                  {trips.map((trip) => (
                    <option key={trip.id} value={trip.id}>
                      {trip.name}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          return (
            <label key={field.name} className="block text-sm font-medium">
              {field.label}
              <input
                name={field.name}
                type={field.type === "datetime" ? "datetime-local" : field.type}
                required={field.required}
                defaultValue={formatDefault(field.type, value)}
                step={field.type === "number" ? "any" : undefined}
                className="mt-1 h-12 w-full rounded-xl border border-line bg-canvas px-4 outline-none ring-blue focus:ring-2"
              />
            </label>
          );
        })}
      </div>

      {entity.key === "trips" ? (
        <div className="grid gap-6 md:grid-cols-3">
          <RelationChecks
            title="Stops"
            name="stop_ids"
            options={stops}
            selected={selectedStops.map((stop) => stop.id)}
            orderPrefix="stop_order_"
            orders={Object.fromEntries(selectedStops.map((stop) => [stop.id, stop.sort_order]))}
          />
          <RelationChecks
            title="Rigs"
            name="vehicle_ids"
            options={vehicles}
            selected={selectedVehicles}
          />
          <RelationChecks
            title="Gearlists"
            name="gearlist_ids"
            options={gearlists}
            selected={selectedGearlists}
          />
        </div>
      ) : null}

      {entity.key === "gearlists" ? (
        <RelationChecks title="Gear" name="gear_ids" options={gear} selected={selectedGear} />
      ) : null}

      <button type="submit" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
        Save {entity.singular.toLowerCase()}
      </button>
    </form>
  );
}

function RelationChecks({
  title,
  name,
  options,
  selected,
  orderPrefix,
  orders,
}: {
  title: string;
  name: string;
  options: Option[];
  selected: string[];
  orderPrefix?: string;
  orders?: Record<string, number>;
}) {
  return (
    <fieldset className="rounded-2xl border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>
      <div className="mt-2 max-h-64 space-y-2 overflow-auto">
        {options.map((option) => (
          <label key={option.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name={name}
              value={option.id}
              defaultChecked={selected.includes(option.id)}
            />
            <span className="flex-1">{option.name}</span>
            {orderPrefix ? (
              <input
                type="number"
                name={`${orderPrefix}${option.id}`}
                defaultValue={orders?.[option.id] ?? 0}
                className="h-8 w-16 rounded-lg border border-line bg-canvas px-2"
              />
            ) : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function formatDefault(type: string, value: unknown) {
  if (value == null) return "";
  if (type === "datetime") {
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime())) return "";
    return date.toISOString().slice(0, 16);
  }
  return String(value);
}
