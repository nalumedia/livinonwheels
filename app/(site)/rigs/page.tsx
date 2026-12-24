import { RigCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { getVehicles } from "@/lib/queries";

export const metadata = {
  title: "Rigs",
  description: "Geek out on some sweet rides.",
};

export default async function RigsPage() {
  const rigs = await getVehicles();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading title="Rigs" description="Geek out on some sweet rides." />
      {rigs.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rigs.map((rig) => (
            <RigCard key={rig.id} rig={rig} />
          ))}
        </div>
      ) : (
        <EmptyState title="No rigs published yet" description="Vans, RVs, and motorcycles will show up here." />
      )}
    </main>
  );
}
