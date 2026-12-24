import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { deleteEntity, togglePublished } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { ADMIN_ENTITIES, isAdminEntity } from "@/lib/admin/entities";

export default function AdminEntityListPage({
  params,
}: {
  params: Promise<{ entity: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-muted">Loading records…</p>}>
      <AdminEntityList params={params} />
    </Suspense>
  );
}

async function AdminEntityList({ params }: { params: Promise<{ entity: string }> }) {
  const { entity: entityKey } = await params;
  if (!isAdminEntity(entityKey)) notFound();
  const entity = ADMIN_ENTITIES[entityKey];
  const supabase = await requireAdmin();
  const { data, error } = await supabase
    .from(entity.table)
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">{entity.label}</h1>
          <p className="mt-2 text-muted">{data?.length ?? 0} records</p>
        </div>
        <Link
          href={`/admin/${entity.key}/new`}
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
        >
          New {entity.singular.toLowerCase()}
        </Link>
      </div>

      <div className="overflow-hidden rounded-[1.4rem] border border-line bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="bg-canvas text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              {entity.hasPublished ? <th className="px-4 py-3 font-medium">Status</th> : null}
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((row) => {
              const record = row as Record<string, unknown>;
              const published = Boolean(record.is_published);
              return (
                <tr key={String(record.id)} className="border-t border-line">
                  <td className="px-4 py-3 font-medium">
                    {String(record[entity.titleField] ?? "Untitled")}
                  </td>
                  {entity.hasPublished ? (
                    <td className="px-4 py-3">
                      <form
                        action={togglePublished.bind(null, entity.key, String(record.id), !published)}
                      >
                        <button
                          type="submit"
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            published ? "bg-[#e7f1ea] text-green-deep" : "bg-canvas text-muted"
                          }`}
                        >
                          {published ? "Published" : "Draft"}
                        </button>
                      </form>
                    </td>
                  ) : null}
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/admin/${entity.key}/${record.id}`} className="font-semibold text-blue-deep">
                        Edit
                      </Link>
                      <form action={deleteEntity.bind(null, entity.key, String(record.id))}>
                        <button type="submit" className="text-red-700">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
