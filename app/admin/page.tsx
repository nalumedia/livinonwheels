import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { ADMIN_NAV } from "@/lib/admin/entities";

export default function AdminHomePage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading dashboard…</p>}>
      <AdminHome />
    </Suspense>
  );
}

async function AdminHome() {
  const supabase = await requireAdmin();
  const counts = await Promise.all(
    ADMIN_NAV.map(async (entity) => {
      const { count } = await supabase
        .from(entity.table)
        .select("*", { count: "exact", head: true });
      return { ...entity, count: count ?? 0 };
    }),
  );

  return (
    <div>
      <h1 className="font-serif text-4xl">Dashboard</h1>
      <p className="mt-2 text-muted">Manage trips, stops, rigs, gear, and journal posts.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {counts.map((entity) => (
          <Link
            key={entity.key}
            href={`/admin/${entity.key}`}
            className="rounded-[1.4rem] border border-line bg-paper p-5"
          >
            <p className="text-sm text-muted">{entity.label}</p>
            <p className="mt-2 font-serif text-4xl">{entity.count}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
