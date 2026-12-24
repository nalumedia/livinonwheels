export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-line bg-paper/70 px-6 py-12 text-center">
      <div className="mb-4 flex items-center justify-center gap-3">
        <span className="h-3.5 w-3.5 rounded-full bg-green" />
        <span className="h-3.5 w-3.5 rounded-full bg-blue" />
      </div>
      <h3 className="font-serif text-2xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-muted">{description}</p>
    </div>
  );
}
