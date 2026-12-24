import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "View all",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-green-deep">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">{title}</h2>
        {description ? <p className="mt-2 max-w-2xl text-muted">{description}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="text-sm font-semibold text-blue-deep underline-offset-4 hover:underline"
        >
          {hrefLabel}
        </Link>
      ) : null}
    </div>
  );
}
