import { GearCard, GearlistCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { getGear, getGearlists } from "@/lib/queries";

export const metadata = {
  title: "Gear",
  description: "Everything you need for livin on the road.",
};

export default async function GearPage() {
  const [gear, gearlists] = await Promise.all([getGear(), getGearlists()]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading title="Gear" description="Everything you need for livin on the road." />
      {gear.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gear.map((item) => (
            <GearCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <EmptyState title="No gear published yet" description="Kit notes and product links will land here." />
      )}

      <section className="mt-16">
        <SectionHeading
          title="Gearlists"
          description="Curated packing lists for winter storms and surf strikes."
        />
        {gearlists.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {gearlists.map((list) => (
              <GearlistCard key={list.id} list={list} />
            ))}
          </div>
        ) : (
          <EmptyState title="No gearlists yet" description="Packing lists will show up here." />
        )}
      </section>
    </main>
  );
}
