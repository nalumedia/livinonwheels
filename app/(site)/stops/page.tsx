import { SectionHeading } from "@/components/section-heading";
import { StopsDirectory } from "@/components/stops-directory";
import { getStops } from "@/lib/queries";

export const metadata = {
  title: "Stops",
  description: "Incredible places to park your wheels.",
};

export default async function StopsPage() {
  const stops = await getStops();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Stops"
        description="Incredible places to park your wheels."
      />
      <StopsDirectory stops={stops} />
    </main>
  );
}
